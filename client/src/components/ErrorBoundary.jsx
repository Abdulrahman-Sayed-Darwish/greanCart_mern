import { Component } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // هنا تقدر تبعت للـ logging (Sentry مثلاً)
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          Oops, something broke
        </h2>
        <p className="text-gray-500 max-w-md">
          An unexpected error occurred. Try reloading the page.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition cursor-pointer"
          >
            Try again
          </button>
          <button
            onClick={() => window.location.assign("/")}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-lg transition cursor-pointer"
          >
            Go home
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
