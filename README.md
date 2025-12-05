# Project template

**Important note:** This is the final project of the EPAM Frontend Program

The project uses sass scripts to compile all .scss files to .css.

To compile them once, you can run 'npm run sass'. To update the website in real time as we make changes to any .scss file, you can either run 'npm run sass:watch' and open the project manually/with Live Server, or just launch the project.

# Project Launch Instructions

## 1. Navigate to the Project Directory

Make sure you are in the correct directory. **All** commands must be run from: '/ecommerce-website'.

## 2. Install Dependencies

Install all required dependencies by running:

npm install

**or**

npm i

## 3. Run the Project

After making sure all the dependencies are installed without errors, type 'npm run dev' in the terminal. The project should open from the home page by your default browser.

# Cross-browser Compatibility

The project has been tested and works well across multiple browsers, although for conventionality I recommend using Google Chrome. To launch the project in a separate browser, modify the **serve** script in package.json:

"serve": "live-server ./src --port=5500 --open=index.html --watch=."

**to**

"serve": "live-server ./src --port=5500 --open=index.html --watch=. --browser=yourdesiredbrowser"

Where **yourdesiredbrowser** is replaced by the respective browser's code (firefox, chrome, msedge, safari, opera). Careful as it is case-sensitive.
