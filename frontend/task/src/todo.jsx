import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "./api/apiaxiosInstance";
import { TASK_API_URL } from "./api/apiHelp";

function Todo() {
	const navigate = useNavigate();
	const [tasks, setTasks] = useState([]);
	const [title, setTitle] = useState("");
	const [error, setError] = useState("");

	useEffect(() => {
		const loadTasks = async () => {
			try {
				const response = await axiosInstance.get(TASK_API_URL.task.getAllTasks);
				setTasks(response.data);
			} catch (requestError) {
				if (requestError.response?.status === 401) {
					localStorage.removeItem("token");
					navigate("/login", { replace: true });
					return;
				}
				setError("Unable to load tasks.");
			}
		};
		loadTasks();
	}, [navigate]);

	const addTask = async (event) => {
		event.preventDefault();
		const trimmedTitle = title.trim();
		if (!trimmedTitle) return;

		try {
			const response = await axiosInstance.post(TASK_API_URL.task.createTask, { title: trimmedTitle });
			setTasks((currentTasks) => [response.data, ...currentTasks]);
			setTitle("");
		} catch {
			setError("Unable to create task.");
		}
	};

	const toggleTask = async (task) => {
		try {
			const response = await axiosInstance.put(TASK_API_URL.task.updateTask(task._id), {
				completed: !task.completed,
			});
			setTasks((currentTasks) => currentTasks.map((currentTask) =>
				currentTask._id === task._id ? response.data : currentTask
			));
		} catch {
			setError("Unable to update task.");
		}
	};

	const deleteTask = async (id) => {
		try {
			await axiosInstance.delete(TASK_API_URL.task.deleteTask(id));
			setTasks((currentTasks) => currentTasks.filter((task) => task._id !== id));
		} catch {
			setError("Unable to delete task.");
		}
	};

	const logout = () => {
		localStorage.removeItem("token");
		navigate("/login", { replace: true });
	};

	return (
		<main className="todo-page">
			<section className="todo-panel">
				<header className="todo-header">
					<div>
						<p className="eyebrow">Your workspace</p>
						<h1>Today&apos;s tasks</h1>
					</div>
					<button className="logout-button" type="button" onClick={logout}>Log out</button>
				</header>

				<form className="task-form" onSubmit={addTask}>
					<input
						aria-label="New task"
						value={title}
						onChange={(event) => setTitle(event.target.value)}
						placeholder="What needs doing?"
					/>
					<button type="submit">Add task</button>
				</form>
				{error && <p className="form-error" role="alert">{error}</p>}

				<div className="task-list">
					{tasks.length === 0 ? (
						<p className="empty-state">No tasks yet. Add the first one above.</p>
					) : tasks.map((task) => (
						<article className={`task-item ${task.completed ? "is-complete" : ""}`} key={task.id}>
							<label>
								<input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
								<span>{task.title}</span>
							</label>
								<button className="delete-button" type="button" onClick={() => deleteTask(task._id)} aria-label={`Delete ${task.title}`}>
								Delete
							</button>
						</article>
					))}
				</div>
			</section>
		</main>
	);
}

export default Todo;
