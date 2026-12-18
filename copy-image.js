import fs from 'fs';

// 1. VolunteerHub Image
const sourcePathVolunteer = 'c:\\Users\\Mehul\\.gemini\\antigravity-ide\\brain\\89d74a85-d8c0-4a33-bec1-ff49e254bb09\\.user_uploaded\\media_1786801203409.png';
const destPathVolunteer = 'c:\\Users\\Mehul\\Desktop\\coding\\Projects Copy\\mehul-portfolio\\mehul-portfolio-3d\\mehul-portfolio\\public\\projects\\volunteerhub-dashboard.png';

// 2. EcoTrack Image
const sourcePathEcoTrack = 'c:\\Users\\Mehul\\.gemini\\antigravity-ide\\brain\\89d74a85-d8c0-4a33-bec1-ff49e254bb09\\.user_uploaded\\media_1786798478228.png';
const destPathEcoTrack = 'c:\\Users\\Mehul\\Desktop\\coding\\Projects Copy\\mehul-portfolio\\mehul-portfolio-3d\\mehul-portfolio\\public\\projects\\ecotrack-dashboard.png';

// 3. LibraryOS Image
const sourcePathLibraryOS = 'c:\\Users\\Mehul\\.gemini\\antigravity-ide\\brain\\89d74a85-d8c0-4a33-bec1-ff49e254bb09\\.user_uploaded\\media_1786801410934.png';
const destPathLibraryOS = 'c:\\Users\\Mehul\\Desktop\\coding\\Projects Copy\\mehul-portfolio\\mehul-portfolio-3d\\mehul-portfolio\\public\\projects\\libraryos-dashboard.png';

// 4. CodeForge Image
const sourcePathCodeForge = 'c:\\Users\\Mehul\\.gemini\\antigravity-ide\\brain\\89d74a85-d8c0-4a33-bec1-ff49e254bb09\\.user_uploaded\\media_1786799514667.png';
const destPathCodeForge = 'c:\\Users\\Mehul\\Desktop\\coding\\Projects Copy\\mehul-portfolio\\mehul-portfolio-3d\\mehul-portfolio\\public\\projects\\codeforge-dashboard.png';

// 5. DayFlow Image
const sourcePathDayFlow = 'c:\\Users\\Mehul\\.gemini\\antigravity-ide\\brain\\89d74a85-d8c0-4a33-bec1-ff49e254bb09\\.user_uploaded\\media_1786801006851.png';
const destPathDayFlow = 'c:\\Users\\Mehul\\Desktop\\coding\\Projects Copy\\mehul-portfolio\\mehul-portfolio-3d\\mehul-portfolio\\public\\projects\\dayflow-dashboard.png';


try {
  // Ensure all images are copied
  fs.copyFileSync(sourcePathVolunteer, destPathVolunteer);
  console.log('Successfully copied the VolunteerHub image.');
  
  fs.copyFileSync(sourcePathEcoTrack, destPathEcoTrack);
  console.log('Successfully copied the EcoTrack image.');
  
  fs.copyFileSync(sourcePathLibraryOS, destPathLibraryOS);
  console.log('Successfully copied the LibraryOS image.');
  
  fs.copyFileSync(sourcePathCodeForge, destPathCodeForge);
  console.log('Successfully copied the CodeForge image.');
  
  fs.copyFileSync(sourcePathDayFlow, destPathDayFlow);
  console.log('Successfully copied the DayFlow image.');
} catch (err) {
  console.error('Error copying file:', err);
}
