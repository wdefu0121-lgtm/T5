const fs = require('fs');
const appTsx = fs.readFileSync('/app/applet/src/App.tsx', 'utf-8');
const index = appTsx.indexOf('function ProfileScreen');
if (index !== -1) {
    const head = appTsx.substring(0, index);
    const newProfile = fs.readFileSync('/app/applet/new_profile.tsx', 'utf-8');
    let withoutImports = newProfile;
    const startOfFunctions = newProfile.indexOf('function ProfileOverview');
    if (startOfFunctions !== -1) {
         withoutImports = newProfile.substring(startOfFunctions);
    }
    fs.writeFileSync('/app/applet/src/App.tsx', head + withoutImports);
    console.log("Successfully fixed App.tsx");
} else {
    console.log("Could not find function ProfileScreen");
}
