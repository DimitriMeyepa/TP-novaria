# Security

## Where is the token kept?

The token is kept in two places:

- in the Redux store (in memory)
- in `sessionStorage`, so the user stays logged in after a page refresh (F5)

It is removed when the user logs out or closes the tab.

## What are the risks?

Any script on the page can read `sessionStorage`. If an attacker runs a script on our page (an XSS attack), they can steal the token and act as the user.

## What should change in production?

- **HTTPS:** without it, the password and the token travel in clear text.
- **HttpOnly cookie:** the server should set the token in a cookie that JavaScript cannot read.
- **Short token life:** the token should expire after a short time.
- **Strict CORS:** the server should allow only one origin, never `*`.
