"""Real browser checks against the public, synthetic gallery."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]


class BrowserTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.axe = Path(os.environ["SDS_AXE_JS"]).read_text(encoding="utf-8")
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/examples/"
        cls.pw = sync_playwright().start()
        options = {"headless": True}
        if os.environ.get("SDS_BROWSER_EXECUTABLE"):
            options["executable_path"] = os.environ["SDS_BROWSER_EXECUTABLE"]
        cls.browser = cls.pw.chromium.launch(**options)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=5)

    def audit(self, page):
        page.evaluate(self.axe)
        violations = page.evaluate("""async () => (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))""")
        self.assertEqual(violations, [])

    def geometry(self, page):
        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        self.assertEqual(page.locator("main").evaluate("e=>getComputedStyle(e).paddingLeft"), "24px" if page.viewport_size["width"] > 760 else "16px")

    def snap(self, page, name):
        if os.environ.get("SDS_SCREENSHOTS"):
            folder = Path(os.environ["SDS_SCREENSHOTS"])
            folder.mkdir(exist_ok=True, parents=True)
            page.screenshot(path=str(folder / (name + ".png")), full_page=True)

    def test_desktop(self):
        page = self.browser.new_page(viewport={"width":1280,"height":900})
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        try:
            page.goto(self.url)
            self.geometry(page)
            self.assertEqual(page.locator("html").evaluate("e=>getComputedStyle(e).backgroundColor"), "rgb(239, 245, 250)")
            self.assertEqual(page.get_by_role("button",name="Save example").evaluate("e=>getComputedStyle(e).backgroundColor"), "rgb(34, 225, 237)")
            self.audit(page)
            self.snap(page, "desktop")
            page.get_by_role("button", name="Collapse navigation").click()
            page.reload()
            expect(page.get_by_role("button", name="Expand navigation")).to_be_visible()
            self.geometry(page)
            self.snap(page, "compact")
            values = page.locator("form").evaluate("form=>Object.fromEntries(new FormData(form))")
            self.assertEqual(values["identifier"], "SDS-001")
            self.assertNotIn("disabled", values)
            expect(page.get_by_label("Read-only identifier")).not_to_be_editable()
            expect(page.get_by_label("Disabled field")).to_be_disabled()
            page.get_by_label("Email example").fill("sample@example.invalid")
            expect(page.get_by_label("Email example")).to_have_attribute("aria-invalid", "false")
            page.get_by_role("button", name="Save example").click()
            expect(page.get_by_role("button", name="Saving…")).to_be_disabled()
            expect(page.get_by_role("status")).to_have_text("Synthetic example saved.")
            page.locator("summary").focus()
            page.keyboard.press("Enter")
            expect(page.get_by_text("Example record A")).to_be_visible()
            page.on("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Reset example").click()
            expect(page.get_by_role("status")).to_have_text("Example reset.")
            self.assertFalse(errors)
        finally:
            page.close()

    def test_mobile(self):
        for width in (320, 375):
            with self.subTest(width=width):
                page = self.browser.new_page(viewport={"width":width,"height":820}, reduced_motion="reduce")
                try:
                    page.goto(self.url)
                    self.geometry(page)
                    self.audit(page)
                    self.snap(page, f"mobile-{width}")
                    menu = page.get_by_role("button", name="Menu")
                    menu.click()
                    drawer = page.get_by_role("dialog")
                    expect(drawer).to_be_visible()
                    self.audit(page)
                    self.snap(page, f"drawer-{width}")
                    page.keyboard.press("Escape")
                    expect(drawer).not_to_be_visible()
                    expect(menu).to_be_focused()
                    menu.click()
                    drawer.get_by_role("link",name="Controls").click()
                    expect(drawer).not_to_be_visible()
                    expect(page.locator("#controls")).to_be_focused()
                    self.geometry(page)
                    menu.click()
                    page.set_viewport_size({"width":1280,"height":900})
                    expect(drawer).not_to_be_visible()
                    expect(page.get_by_role("button",name="Collapse navigation")).to_be_focused()
                finally:
                    page.close()


if __name__ == "__main__":
    unittest.main()
