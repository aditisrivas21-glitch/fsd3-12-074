import SubmitButton from "./SubmitButton";

const Login19 = () => {
  const handleLogin = async (formData) => {
    const username = formData.get("uname");
    const password = formData.get("upass");
    console.log(username, password);

    await new Promise((resolve) => setTimeout(resolve, 2000));
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Login19 Form
        </h2>
        <form action={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            name="uname"
            placeholder="Enter username"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <input
            type="password"
            name="upass"
            placeholder="Enter password"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <SubmitButton />
        </form>
      </div>
    </div>
  );
};

export default Login19;
