// Case study: Cybersecurity product UX at ARCON (May 2023 – Jul 2025). Under NDA.
// Sources: Shruti's Framer case study, her old Wix case studies and her answers.
// Only screenshots she has already published may be shown.
const IMG = 'case-studies/arcon/'

export const arcon = {
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'lead', text: 'Taking IT out of the bottleneck for temporary server access, without making access any less secure.' },
        {
          type: 'p',
          text: 'ARCON, based in Mumbai, makes an Endpoint Privilege Access Management product that controls who can access an organization’s servers. More than 500 IT administrators across client organizations used its dashboards to manage that access.',
        },
        {
          type: 'p',
          text: 'I joined as a software developer, and my job was to build the product’s frontend. But there was no UX research team, so I also did the research myself: I talked to the people who used and paid for the product, found where the process broke down, and then designed and built the fixes.',
        },
        {
          type: 'stats',
          items: [
            { value: '10+', label: 'stakeholders from the internal admin team and 4 client organizations' },
            { value: '3', label: 'internal product teams the new flow had to work across' },
            { value: '~30%', label: 'less time to complete the same task' },
            { value: '~50%', label: 'higher user satisfaction' },
          ],
        },
        {
          type: 'p',
          text: 'The research led to one main redesign, the temporary server access flow, and two more features I built on my own: self-service password management and a secure desktop app for viewing passwords.',
        },
      ],
    },
    {
      id: 'problem',
      label: 'The problem',
      blocks: [
        {
          type: 'p',
          text: 'When a manager needed to give an employee temporary access to a server, they had to ask an IT admin to register that employee. The admin added the employee to the database, assigned an identity by hand, and emailed the password to both the manager and the employee.',
        },
        {
          type: 'cards',
          items: [
            { title: 'Slow', text: 'Every request waited on an IT admin, even for short, temporary access.' },
            { title: 'Too many people', text: 'A simple request passed through the manager, IT and the employee before anything happened.' },
            { title: 'A security risk', text: 'Passwords travelled by email, so anyone who saw the email could use them.' },
          ],
        },
      ],
    },
    {
      id: 'research',
      label: 'Research',
      blocks: [
        {
          type: 'p',
          text: 'I worked with the people who pay for and use the product: members of ARCON’s internal admin team and two to three people from each of four client organizations, more than 10 stakeholders in total.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Surveys', text: 'Asked IT admins, managers and employees how they request, approve and receive access today.' },
            { title: 'Interviews', text: 'Talked through where the process slowed down and where people worked around it.' },
            { title: 'Contextual inquiry', text: 'Watched participants complete the access process in their own setup.' },
            { title: 'Usability testing', text: 'Tested the redesigned flow with the same groups and changed it based on what they struggled with.' },
          ],
        },
        { type: 'h3', text: 'What I learned' },
        {
          type: 'cards',
          items: [
            { title: 'Speed is part of security', text: 'If the secure path is slow, people build workarounds. The secure path has to be the fast one.' },
            { title: 'The delay was in the handoffs', text: 'Time was lost between people, not on any single screen, so the whole flow mattered more than the interface.' },
            { title: 'Efficient isn’t always right', text: 'The most efficient-looking solution didn’t fit how managers and employees actually work, so the design had to.' },
          ],
        },
      ],
    },
    {
      id: 'design',
      label: 'The redesign',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Pre-registered employees', text: 'Every employee is registered ahead of time, so access no longer starts with IT.' },
            { title: 'Request and approve', text: 'The employee requests access to a server, and a manager who already has access to that server approves it.' },
            { title: 'One-time password', text: 'The employee gets an email with a password-generator app, installs it, and receives a one-time password after entering their own endpoint password.' },
          ],
        },
        {
          type: 'cards',
          items: [
            { title: 'Trade-off: IT stays informed', text: 'I didn’t remove IT entirely. IT still sees every request and approval, but it’s no longer the bottleneck.' },
            { title: 'Why it’s more secure', text: 'Even if the email reaches the wrong person, they can’t generate a one-time password without the approved employee’s endpoint password.' },
          ],
        },
        {
          type: 'p',
          text: 'I then built the dashboards in Angular and TypeScript and worked with the backend services and APIs to make the flow work across the three product teams whose software was being integrated.',
        },
      ],
    },
    {
      id: 'password-management',
      label: 'Self-service passwords',
      blocks: [
        {
          type: 'p',
          text: 'The research also showed gaps in how the product handled passwords. Only administrators could create and manage them, initial passwords were emailed to users who had no way to change them, nothing forced periodic updates, and password problems created a lot of support tickets. I was asked to fix this on my own, and built it in Angular with a .NET Core backend in June 2024.',
        },
        {
          type: 'list',
          items: [
            'A password change is required on first login, so initial emailed passwords can’t stay in use',
            'Admins can force password changes after a set number of days, with expiry notifications',
            'Strength checks, a password policy and password history checks on every new password',
            'A simple form: the Change Password button stays disabled until all three fields are filled, and the new and confirm fields must match',
          ],
        },
        {
          type: 'p',
          text: 'Users could now manage their own passwords, admins had less password work, and the team saw fewer password-related support tickets.',
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}pw-form-empty.webp`, alt: 'Change password form with current, new and confirm password fields and a disabled Change Password button', caption: 'The Change Password button stays disabled until all three fields are filled.' },
            { src: `${IMG}pw-mismatch.webp`, alt: 'Change password form showing an error that the new password and confirm password do not match', caption: 'New Password and Confirm Password must match.' },
          ],
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}pw-policy.webp`, alt: 'Change password form showing an error that the password must be at least 8 characters long', caption: 'Password policy enforcement, such as a minimum of 8 characters.' },
            { src: `${IMG}pw-success.webp`, alt: 'Message saying Password Changed Successfully with a Login to your account button', caption: 'After a successful password update.' },
          ],
        },
      ],
    },
    {
      id: 'password-viewer',
      label: 'Secret Password Viewer',
      blocks: [
        {
          type: 'p',
          text: 'Files with encrypted password data had to be readable only by the authorized user, even though several people can log in to the same computer. In October 2023 I built a desktop app for this, on my own.',
        },
        {
          type: 'cards',
          items: [
            { title: 'No extra login', text: 'The app checks which operating-system user is logged in, so only the authorized user can open it.' },
            { title: 'Stays on the machine', text: 'Its secured APIs run on the local computer, so the decrypted data never leaves it.' },
            { title: 'Easy upload', text: 'Drag and drop or select several text, Word or zip files at once, then view the decrypted content with a show-password option.' },
            { title: 'Works everywhere', text: 'Built in Angular and .NET Core and packaged with Electron for Windows, Linux and macOS.' },
          ],
        },
        { type: 'figure', src: `${IMG}viewer-no-access.webp`, narrow: true, alt: 'Electron Password App screen saying You do not have access to Electron Password App', caption: 'Only the authorized user can open the app.' },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}viewer-upload.webp`, alt: 'Password app with an empty table and a drag and drop area for files', caption: 'Drag and drop files, or click to select them.' },
            { src: `${IMG}viewer-multiple-files.webp`, alt: 'Password app with a dialog listing a zip file ready to upload', caption: 'Upload several files at a time.' },
          ],
        },
        {
          type: 'gallery',
          items: [
            { src: `${IMG}viewer-decrypted.webp`, alt: 'Password app table listing user names, host names, update times and Show Password buttons', caption: 'The decrypted file contents, shown as a table.' },
            { src: `${IMG}viewer-show-password.webp`, alt: 'Password app with a dialog showing the password for one user', caption: 'Show Password reveals one password at a time.' },
          ],
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Outcome & reflection',
      blocks: [
        {
          type: 'p',
          text: 'After the redesign, IT was involved much less, the same task took about 30% less time when we timed it before and after, and satisfaction went up about 50% in surveys and interviews with the same groups.',
        },
        {
          type: 'p',
          text: 'This was the project where I realized I liked the research as much as the code. I was hired to build screens, but since nobody else was talking to users, I had to, and also it changed what I built, because the real problem wasn’t any one screen but all the waiting between people. Being the one who researched it and then built it meant nothing got lost in a handoff, which honestly is the same lesson the project taught me.',
        },
      ],
    },
  ],
}
