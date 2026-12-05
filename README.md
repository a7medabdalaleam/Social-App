# Social App

A responsive social networking application built with Angular. Users can register, sign in, browse posts and communities, manage their profile, view notifications and post details, and change their password.

## Features

- User registration and login
- Authentication and guest route protection
- Timeline feed and community views
- Create and browse posts
- Post details and comments
- User profiles and notifications
- Change password
- English and Arabic translations
- Light and dark theme support
- Loading indicators and API error handling

## Tech Stack

- Angular 21
- TypeScript
- Tailwind CSS 4
- RxJS
- Ngx Translate
- Flowbite
- Ngx Spinner
- Ngx Toastr
- Font Awesome
- Vitest

## API

The application uses the Route Posts API:

```text
https://route-posts.routemisr.com
```

The API base URL is configured in `src/environments/environment.ts`.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Angular CLI 21 or newer

## Installation

```bash
npm install
```

## Development Server

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Main Routes

| Route              | Description          | Access        |
| ------------------ | -------------------- | ------------- |
| `/login`           | Sign in              | Guest         |
| `/register`        | Create an account    | Guest         |
| `/timeline-Feed`   | Social timeline      | Authenticated |
| `/Community`       | Community feed       | Authenticated |
| `/profile`         | Current user profile | Authenticated |
| `/details/:id`     | Post details         | Authenticated |
| `/userprofile/:id` | Other user profile   | Authenticated |
| `/notifiaction`    | Notifications        | Authenticated |
| `/changepassword`  | Change password      | Authenticated |

## Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running Unit Tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use:

```bash
npm test
```

## Project Structure

```text
src/app/
├── core/          # Guards, interceptors, services, models, and utilities
├── features/      # Authentication and application feature components
├── layouts/       # Authentication and main page layouts
└── shared/        # Shared UI components, directives, and pipes
```

## Running End-to-End Tests

Angular CLI does not include an end-to-end framework by default. Configure one such as Cypress or Playwright if needed.

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular CLI Reference](https://angular.dev/tools/cli)

## License

This project is for educational and personal use.
