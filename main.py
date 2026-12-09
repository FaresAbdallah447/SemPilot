"""
main.py — SemPilot application entry point.

This file opens the desktop window using pywebview and exposes a minimal
Python API to JavaScript. It is a verification-only stub; no product
features are implemented here.
"""

import os
import webview


class SemPilotAPI:
    """
    Minimal Python API exposed to JavaScript through the pywebview bridge.

    Every public method on this class becomes callable from JavaScript as
    pywebview.api.<method_name>().  Methods must return JSON-serialisable
    values (dicts, lists, strings, numbers, booleans, or None).
    """

    def ping(self) -> dict:
        """
        Health-check for the JavaScript-Python bridge.

        Returns a simple status dict so the frontend can confirm that
        the bridge is alive and that Python is reachable.
        """
        return {
            "status": "ok",
            "message": "SemPilot bridge is working",
        }


def resolve_frontend_path() -> str:
    """
    Return the absolute path to frontend/index.html.

    We resolve the path relative to main.py so the application works
    regardless of which directory the user launches it from.
    """
    # __file__ is the absolute path to this script.
    script_dir = os.path.dirname(os.path.abspath(__file__))
    html_path = os.path.join(script_dir, "frontend", "index.html")
    return html_path


def main() -> None:
    """
    Create and start the SemPilot desktop window.

    pywebview.create_window() sets up the window configuration.
    pywebview.start() hands control to the native webview event loop;
    the application exits when the user closes the window.
    """
    html_path = resolve_frontend_path()

    # Verify the HTML file exists before trying to load it.
    if not os.path.isfile(html_path):
        raise FileNotFoundError(
            f"Frontend not found at: {html_path}\n"
            "Make sure frontend/index.html exists next to main.py."
        )

    # Use a file:// URL so pywebview loads the file from disk.
    # This is required for offline operation (design.md §6.1).
    file_url = f"file://{html_path}"

    api = SemPilotAPI()

    window = webview.create_window(
        title="SemPilot",
        url=file_url,
        js_api=api,          # exposes `api` as `pywebview.api` in JavaScript
        width=1200,
        height=800,
        min_size=(800, 600), # prevent the window from becoming unusably small
        resizable=True,
    )

    # debug=False keeps the right-click context menu out of production use.
    # Set debug=True if you need browser DevTools during development.
    webview.start(debug=False)


if __name__ == "__main__":
    main()
