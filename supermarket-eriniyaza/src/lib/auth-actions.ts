"use server"

import fs from "fs/promises"
import path from "path"
import { User } from "@/context/AuthContext"

const USERS_FILE_PATH = path.join(process.cwd(), "src/lib/users.json")

/**
 * Reads users from the JSON file.
 */
export async function getUsersAction(): Promise<User[]> {
    try {
        const fileContent = await fs.readFile(USERS_FILE_PATH, "utf-8")
        return JSON.parse(fileContent)
    } catch (error) {
        console.error("Error reading users file:", error)
        return []
    }
}

/**
 * Saves a new user to the JSON file.
 * Returns { success: true } or { success: false, message: string }
 */
export async function registerUserAction(userData: User): Promise<{ success: boolean; message?: string }> {
    try {
        const users = await getUsersAction()

        // Check for duplicate email again on server side as a safety measure
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: "Email уже используется" }
        }

        users.push(userData)

        // Write the updated list back to the file
        await fs.writeFile(USERS_FILE_PATH, JSON.stringify(users, null, 2), "utf-8")

        return { success: true }
    } catch (error) {
        console.error("Error writing to users file:", error)
        return { success: false, message: "Ошибка сервера при сохранении данных" }
    }
}
