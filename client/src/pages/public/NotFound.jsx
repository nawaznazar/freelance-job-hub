import React from "react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button.jsx";

export default function NotFound(){
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="text-4xl font-extrabold">404</div>
        <div className="mt-2 text-muted-fg">That page doesn’t exist.</div>
        <div className="mt-6">
          <Link to="/"><Button>Go home</Button></Link>
        </div>
      </div>
    </div>
  );
}
