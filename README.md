
# Next.js Multi-Language Documentation Site

This is a high-performance documentation portal built with Next.js (App Router), featuring Incremental Static Regeneration (ISR), Internationalization (i18n), client-side search, an API reference page using Swagger UI, and Docker containerization.

## 🚀 Features

*   **⚡ Incremental Static Regeneration (ISR)**: Documentation pages are statically generated at build time and revalidated every 60 seconds to ensure fresh content without full rebuilds.
*   **🌐 Internationalization (i18n)**: Full support for English (`en`), Spanish (`es`), French (`fr`), and German (`de`) via sub-path routing (e.g., `/es/docs/...`).
*   **🔍 Client-Side Search**: Integrated full-text search using `flexsearch` that indexes documentation content.
*   **📚 API Reference**: Interactive API documentation rendered using `swagger-ui-react` from an OpenAPI specification (`/api-reference`).
*   **🐳 Dockerized**: Fully containerized environment with a production-ready `Dockerfile` and `docker-compose.yml`.
*   **🎨 Core UI Components**:
    *   Responsive Sidebar Navigation
    *   Dark/Light Theme Toggle
    *   Language Switcher
    *   Version Selector (v1, v2, v3)
    *   Code Blocks with "Copy" functionality
    *   Auto-generated Table of Contents
    *   Feedback Widget

## 🛠 Prerequisites

*   **Docker** and **Docker Compose** (Recommended)
*   **Node.js** 18+ (If running locally without Docker)

## 📦 Installation & Running

### Option 1: Using Docker (Recommended)

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Environment Setup:**
    The application uses a `.env.example` file. Docker Compose handles environment variables automatically, but you can create a `.env` file if needed.
    ```bash
    cp .env.example .env
    ```

3.  **Build and Run:**
    ```bash
    docker-compose up --build
    ```
    The application will be available at [http://localhost:3000](http://localhost:3000).

### Option 2: Manual Setup (Local Development)

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Visit [http://localhost:3000](http://localhost:3000).

3.  **Build for production:**
    ```bash
    npm run build
    npm start
    ```

## 📂 Project Structure

```
├── _docs/                  # Documentation source files (Markdown)
│   ├── v1/
│   │   ├── en/             # English content
│   │   ├── es/             # Spanish content
│   │   └── ...
│   └── ...
├── public/
│   ├── openapi.json        # OpenAPI specification file
│   └── ...
├── src/
│   ├── app/                # Next.js App Router root
│   │   ├── [lang]/         # Locale-based dynamic routes
│   │   │   ├── docs/       # Documentation pages
│   │   │   ├── api-reference/ # API Reference page
│   │   │   └── ...
│   │   └── api/            # API routes (e.g., Search index)
│   ├── components/         # Reusable UI components (Header, Sidebar, etc.)
│   ├── lib/                # Utility functions (doc parsing, markdown)
│   ├── i18n-config.ts      # i18n configuration
│   └── middleware.ts       # Middleware for locale detection/routing
├── Dockerfile              # Docker build instructions
├── docker-compose.yml      # Docker orchestration
└── ...
```

## ✅ Verification Steps

You can verify the core features as follows:

1.  **ISR**: Check the response headers of any doc page (e.g., `/en/docs/v1/introduction`). You should see `Cache-Control: s-maxage=60, stale-while-revalidate`.
2.  **i18n**: Navigate to `/es/docs/v1/introduction`. The content and UI language should reflect Spanish.
3.  **Search**: Use the search bar in the header. It indexes content from `_docs`.
4.  **API Reference**: Go to `/api-reference`. The Swagger UI should load and display the "Sample API".
5.  **Language Switching**: Use the language dropdown in the header to switch locales. The URL should update accordingly.

## 📝 Configuration

*   **Environment Variables**: Defined in `.env.example`.
*   **Documentation Content**: Add/Edit markdown files in `_docs/{version}/{lang}/`.
*   **OpenAPI Spec**: Update `public/openapi.json` to change the API reference documentation.

---
**Note**: This project is built for demonstration purposes. Content in `_docs/` is sample data.
