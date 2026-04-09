import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error.toString() };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2 style={{ textAlign: "center", color: "red" }}>Something went wrong: {this.state.errorMsg}</h2>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
