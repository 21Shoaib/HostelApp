export async function up({ context: queryInterface }) {
    await queryInterface.bulkInsert("roles", [
        {
            id: crypto.randomUUID(),
            roleName: "Admin",
            description: "Administrator with full access",
            status: "active",
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: crypto.randomUUID(),
            roleName: "Student",
            description: "Regular student user",
            status: "active",
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: crypto.randomUUID(),
            roleName: "Manager",
            description: "Hostel manager",
            status: "active",
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]);
}

export async function down({ context: queryInterface }) {
    await queryInterface.bulkDelete(
        "roles",
        {
            roleName: ["Admin", "Student", "Manager"],
        }
    );
}