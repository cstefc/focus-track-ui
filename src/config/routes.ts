import Home from "@/features/home/Home";
import Today from "@/features/today/Today"
import ProjectScreen from "@/features/project/ProjectScreen";
import ProjectsScreen from "@/features/projects/ProjectsScreen";
import Calendar from "@/features/calendar/Calendar";
import Dashboard from "@/features/dashboard/Dashboard";
import {JSX} from "react";

export interface RouteType {
    path: string;
    component: () => JSX.Element;
    name: string;
    protected: boolean;
    navbar: boolean;
}

const routes: RouteType[] = [

    /* -----| Public Routes |----- */
    {
        path: "",
        component: Home,
        name: "home",
        protected: false,
        navbar: false,
    },

    /* -----| Protected Routes |------ */

    {
        path: "/today",
        component: Today,
        name: "today",
        protected: true,
        navbar: true,
    },
    {
        path: "/projects",
        component: ProjectsScreen,
        name: "projects",
        protected: true,
        navbar: true,
    },
    {
        path: "/projects/:id",
        component: ProjectScreen,
        name: "Project",
        protected: true,
        navbar: false,
    },
    {
        path: "/planning",
        component: Calendar,
        name: "calendar",
        protected: true,
        navbar: true,
    },
    {
        path: "/insights",
        component: Dashboard,
        name: "insights",
        protected: true,
        navbar: true,
    },
];

export default routes;
