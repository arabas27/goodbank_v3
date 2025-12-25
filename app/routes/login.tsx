import { Form, useActionData, redirect } from "react-router";
import { TextInput } from "../components/FormInputs";

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const email = String(form.get("email") || "");
  const password = String(form.get("password") || "");

  // Stub authentication: replace with real auth logic / API call
  if (email === "user@example.com" && password === "password") {
    return redirect("/");
  }

  return { error: "Invalid email or password." };
}

export function meta() {
  return [{ title: "Login" }];
}

export default function Login() {
  const data = useActionData() as { error?: string } | null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-semibold mb-4">Sign in to your account</h1>

        {data?.error && (
          <div className="mb-4 text-sm text-red-700 bg-red-100 p-3 rounded">
            {data.error}
          </div>
        )}

        <Form method="post" className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <TextInput
              name="email"
              type="email"
              required
              //   className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <TextInput
              name="password"
              type="password"
              required
              //   className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm">
              <input type="checkbox" name="remember" className="mr-2" />{" "}
              Remember me
            </label>
            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot?
            </a>
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Sign in
            </button>
          </div>
        </Form>
      </div>
    </main>
  );
}
