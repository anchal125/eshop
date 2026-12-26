import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("UI crash caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.5em" }}>Something went wrong</h1>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.assign("/");
            }}
          >
            Go back home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
