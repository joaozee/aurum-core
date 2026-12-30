import React from "react";
import { Button } from "@/components/ui/button";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background">
          <div className="max-w-md w-full bg-card border border-border rounded-xl p-6 text-center space-y-3">
            <p className="text-base font-semibold text-foreground">Algo deu errado ao carregar o app</p>
            <p className="text-xs text-muted-foreground break-words">
              {String(this.state.error?.message || this.state.error)}
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-gold hover:bg-gold-hover text-black"
            >
              Recarregar
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}