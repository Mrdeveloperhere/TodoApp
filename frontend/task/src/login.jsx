import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./api/apiaxiosInstance";
import { USER_API_URL } from "./api/apiHelp";

function Login() {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ email: "", password: "" });
	const [error, setError] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (event) => {
		setFormData({ ...formData, [event.target.name]: event.target.value });
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setError("");
		setIsSubmitting(true);

		try {
			const response = await axiosInstance.post(USER_API_URL.user.login, formData);
			localStorage.setItem("token", response.data.token);
			navigate("/todo");
		} catch (requestError) {
			setError(
				requestError.response?.data?.message ||
					"Unable to log in. Check that the backend is running."
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<main className="login-page">
			<form className="login-form" onSubmit={handleSubmit}>
				<p className="eyebrow">Task manager</p>
				<h1>Welcome back</h1>
				<p className="subtitle">Sign in to continue to your tasks.</p>

				<label htmlFor="email">Email</label>
				<input
					id="email"
					name="email"
					type="email"
					value={formData.email}
					onChange={handleChange}
					autoComplete="email"
					required
				/>

				<label htmlFor="password">Password</label>
				<input
					id="password"
					name="password"
					type="password"
					value={formData.password}
					onChange={handleChange}
					autoComplete="current-password"
					required
				/>

				{error && <p className="form-error" role="alert">{error}</p>}

				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Signing in..." : "Sign in"}
				</button>
				<p className="auth-switch">
					New here? <button type="button" onClick={() => navigate("/signup")}>Create an account</button>
				</p>
			</form>
		</main>
	);
}

export default Login;