# GilbertIMAGE

A responsive GilbertIMAGE login-page design with a camera-inspired background and Rwanda's flag colors.

## Run locally

Requires Node.js 18 or newer. No packages need to be installed.

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000). Set `PORT` to use another port.

## Tests

```sh
npm test
```

## Docker

```sh
docker build -t gilbertimage .
docker run --rm -p 3000:3000 gilbertimage
```

The sign-in form is a front-end preview only. It does not create accounts or authenticate users; connect it to a secure authentication service before using it for real accounts.
