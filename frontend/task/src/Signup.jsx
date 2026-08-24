import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./api/apiaxiosInstance";
import { USER_API_URL } from "./api/apiHelp";

function Signup() {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ name: "", email: "", password: "" });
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
			const response = await axiosInstance.post(USER_API_URL.user.register, formData);
			localStorage.setItem("token", response.data.token);
			navigate("/todo", { replace: true });
		} catch (requestError) {
			setError(
				requestError.response?.data?.message ||
					"Unable to create your account. Check that the backend is running."
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<main className="login-page">
			<form className="login-form" onSubmit={handleSubmit}>
				<p className="eyebrow">Task manager</p>
				<h1>Create account</h1>
				<p className="subtitle">Set up your account to start managing tasks.</p>

				<label htmlFor="name">Name</label>
				<input id="name" name="name" value={formData.name} onChange={handleChange} autoComplete="name" required />

				<label htmlFor="signup-email">Email</label>
				<input id="signup-email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" required />

				<label htmlFor="signup-password">Password</label>
				<input id="signup-password" name="password" type="password" minLength="6" value={formData.password} onChange={handleChange} autoComplete="new-password" required />

				{error && <p className="form-error" role="alert">{error}</p>}

				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Creating account..." : "Create account"}
				</button>
				<p className="auth-switch">
					Already have an account? <button type="button" onClick={() => navigate("/login")}>Sign in</button>
				</p>
			</form>
		</main>
	);
}

export default Signup;
