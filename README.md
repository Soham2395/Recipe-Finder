# Smart Recipe Finder

A Next.js 14 application that helps users discover recipes based on available ingredients, mood, and dietary preferences using TheMealDB API and OpenAI.

## Features

- Search for recipes using natural language
- Filter recipes based on available ingredients
- Get AI-powered recipe recommendations based on mood and preferences
- Responsive design that works on all devices
- Built with Next.js 14, TypeScript, and Tailwind CSS

## Prerequisites

- Node.js 18 or later
- npm or yarn
- OpenAI API key

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/smart-recipe-finder.git
   cd smart-recipe-finder
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create a `.env.local` file in the root directory and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
OPENAI_API_KEY=your_openai_api_key_here
```

## API Routes

- `GET /api/recipes?ingredients=chicken,rice&prompt=quick and healthy`
  - Fetches recipes based on ingredients and optional natural language prompt
  - Returns a list of recipes with AI-generated match reasons

## Built With

- [Next.js](https://nextjs.org/) - The React Framework for Production
- [TypeScript](https://www.typescriptlang.org/) - TypeScript is a typed superset of JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [TheMealDB API](https://www.themealdb.com/) - Free meal database
- [OpenAI API](https://openai.com/) - AI-powered recipe recommendations

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
