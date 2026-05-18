# Exam-App-In-Touch

A responsive and interactive Recipe Carousel application built as a frontend programming exam. This project showcases modern web development practices including responsive design, component-driven architecture, and smooth interactions.

## Features

- **Responsive Carousel:** Fully responsive layout that adapts seamlessly across Mobile, Tablet, and Desktop screens.
- **Custom Navigation:** Intuitive and dynamic Next/Prev navigation buttons that center correctly on the carousel.
- **Stateful Navigation:** Navigation buttons automatically disable when reaching the beginning or end of the carousel.
- **Optimized UI/UX:** Clean styling with Tailwind CSS, custom typography utilities, and smooth hover effects.
- **Component-Driven:** Modular components like `RecipeCard`, `RecipeHero`, and `RecipeCarousel`.

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Carousel:** [Swiper React](https://swiperjs.com/react)
- **Icons:** [Lucide React](https://lucide.dev/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Card, Button)

## Getting Started

### Prerequisites

Make sure you have Node.js installed. It's recommended to use `pnpm` as the package manager.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/weerr12/Exam-App-In-Touch.git
   cd Exam-App-In-Touch
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Implementation Details

- **Responsive Design:** The application avoids fixed heights in favor of flex layouts and relative positioning, ensuring that content (like recipe meta information) is never cut off on smaller screens.
- **Performance:** `React.memo` can be utilized for list items like `RecipeCard` to prevent unnecessary re-renders. Next/Image is used for optimized image loading.
