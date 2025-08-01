import React, { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useForm } from "@inertiajs/react";
import InputLabel from "@/Components/InputLabel";
import InputError from "@/Components/InputError";
import axios from "axios";

export default function Task() {
    const [tasks, setTasks] = useState([]);
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                await axios.get("http://localhost:8000/sanctum/csrf-cookie", {
                    withCredentials: true,
                });

                const res = await axios.get(
                    "http://localhost:8000/api/task/get",
                    {
                        withCredentials: true,
                    }
                );

                console.log("The Data,", res.data.tasks);
                setTasks(res.data.tasks);
            } catch (error) {
                console.error("Something went wrong!", error.response);
            }
        };

        fetchTasks();

        const interval = setInterval(fetchTasks, 1000);
        return () => clearInterval(interval);
    }, []);

    const checkAuth = async () => {
        const res = await axios.get("http://localhost:8000/api/user", {
            withCredentials: true,
        });
        console.log("Authenticated user:", res.data);
    };

    checkAuth();

    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        description: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post("/task");
        reset();
    };

    return (
        <AuthenticatedLayout>
            <h1>Create a new Task</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <InputLabel htmlFor="name" value="Name" />
                    <input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                    />
                    <InputError message={errors.name} />
                </div>
                <div>
                    <InputLabel htmlFor="description" value="Description" />
                    <input
                        type="text"
                        id="description"
                        name="description"
                        value={data.description}
                        onChange={(e) => setData("description", e.target.value)}
                    />
                    <InputError message={errors.description} />
                </div>

                <button type="submit" disabled={processing}>
                    Save
                </button>
            </form>
            <h2 className="mt-6 text-lg font-semibold">Tasks</h2>
            <ul className="mt-2">
                {tasks.map((task) => (
                    <li key={task.id} className="border-b py-2">
                        <strong>{task.name}</strong> - {task.description}
                    </li>
                ))}
            </ul>
        </AuthenticatedLayout>
    );
}
