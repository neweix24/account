# Neweix Account Website Design

## Approved design direction
- Brand palette: dark navy, electric blue, white and light blue.
- Typography: clean sans-serif with a restrained display face.
- Language direction: English and Bangla-ready UI; signup stores the selected language.
- Responsive behavior: mobile, tablet and desktop.
- Header: Neweix wordmark on the left; Connect and hamburger menu on the right.
- Search: full-width search row directly below the header.
- Mobile bottom navigation: Home, Shop, Wallet and Account.
- Menu: Home, Neweix Shop, Eixon, Account, Connect, Eixora, Neweix+, Explore, Information, Settings and Legal.
- Service links are routed through the Neweix Services directory until each canonical service URL is confirmed.

## Implemented in this design pass
- Replaced the minimal Account landing page with a designed Neweix Account overview, sign-in/create-account actions and service cards.
- Added a shared responsive header, search presentation, ecosystem menu, footer and fixed mobile bottom navigation.
- Applied a consistent visual system to signup, login, account/profile management, MFA, sessions, phone verification and legal pages through the shared layout and stylesheet.
- Added responsive layouts, visible focus states, reduced-motion support, mobile safe-area spacing and accessible navigation labels.
- Preserved the existing authentication and Account/Profile server actions.

## Not included
- Search is currently a visual entry point; search indexing and query behavior are not implemented.
- Service cards use the central Services directory rather than guessed service subdomains.
- This is a presentation-only change. It does not apply database migrations, change authentication, enable OTP, or deploy the production Worker.

## Review note
The design branch is based on the identity/profile implementation branch. Merge the identity/profile work first, then merge this UI branch into that branch or retarget it to the updated base before release.
