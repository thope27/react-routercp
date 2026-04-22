import { useReducer, useState } from "react";
import { Link } from "react-router-dom";
import { signupFormSchema } from "../../helpers/form-validators";

const initialState = {
  firstname: "",
  lastname: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const reducer = (state, action) => {
  //   console.log(action);
  switch (action.type) {
    case "FIRST_NAME":
      return {
        ...state,
        firstname: action.payload,
      };

    case "LAST_NAME":
      return {
        ...state,
        lastname: action.payload,
      };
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
    case "CONFIRM_PASSWORD":
      return {
        ...state,
        confirmPassword: action.payload,
      };

    default:
      return state;
  }
};

const SignupForm = () => {
  const [formData, dispatch] = useReducer(reducer, initialState);
  const [error, setError] = useState({ message: "", field: "" });

  const onSubmitForm = async (event) => {
    event.preventDefault();

    try {
      await signupFormSchema.validate(formData, { abortEarly: false });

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
          Create an Account
        </h2>

        <form className="space-y-4" onSubmit={onSubmitForm}>
          {/* First Name */}
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <input
              type="text"
              name="firstname"
              placeholder="Enter first name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(event) =>
                dispatch({ type: "FIRST_NAME", payload: event.target.value })
              }
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Last Name</label>
            <input
              type="text"
              name="lastname"
              placeholder="Enter last name"
              onChange={(event) =>
                dispatch({ type: "LAST_NAME", payload: event.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              onChange={(event) =>
                dispatch({
                  type: "CONFIRM_PASSWORD",
                  payload: event.target.value,
                })
              }
              placeholder="Confirm password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Register
          </button>
        </form>

        {/* Already have account */}
        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-blue-600 cursor-pointer hover:underline font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;
