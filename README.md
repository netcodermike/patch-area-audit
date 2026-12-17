# Patch Area Audit

Calculate area, perimeter, and winding from vertices of a polygonal patch.

![Sample run from Patch Area Audit](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

List ordered [x,y] vertices of a simple polygon without repeating the start. Use Cartesian coordinates. Self-crossing inputs are outside the supported model.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `bounds`

Reports the axis-aligned bounding rectangle in the original coordinate system. Input files can use UTF-8 with or without a byte order mark.
