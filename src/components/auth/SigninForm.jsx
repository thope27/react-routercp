import { useReducer, useState } from "react";
import { signinFormSchema } from "../../helpers/form-validators";
import { Link } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

const reducer = (state, action) => {
  //   console.log(action);
  switch (action.type) {
    case "EMAIL":
      return {
        ...state,
        email: action.payload,
      };
    case "PASSWORD":
      return {
        ...state,
        password: action.payload,
      };
    default:
      return state;
  }
};

const SigninForm = () => {
  const [formData, dispatch] = useReducer(reducer, initialState);
  const [error, setError] = useState({ message: "", field: "" });

  const onSubmitForm = async (event) => {
    event.preventDefault();

    try {
      await signinFormSchema.validate(formData, { abortEarly: false });

      console.log("form is valid");
    } catch (error) {
      setError({
        message: error.inner[0].message,
        field: error.inner[0].path,
      });
    }
  };

  return (
    <div className="min-h-screen  flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full mt-11 max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Signin to your Account
        </h2>

        <form className="space-y-4" onSubmit={onSubmitForm}>
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="text"
              name="email"
              placeholder="Enter email"
              onChange={(event) =>
                dispatch({ type: "EMAIL", payload: event.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              onChange={(event) =>
                dispatch({ type: "PASSWORD", payload: event.target.value })
              }
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Sign in
          </button>
        </form>

        {/* Already have account */}
        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 cursor-pointer hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SigninForm;
