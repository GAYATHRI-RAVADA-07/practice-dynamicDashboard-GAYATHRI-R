function DynamicDashboard(){
    const userName = "Gayathri";
    const isPremiumUser = true;

    const tasks = [
        {taskName:"Complete react lesson",completed:true},
        {taskName:"Practice JSX",completed:true},
        {taskName:"Build Dashboard",completed:false},
        {taskName:"Push code to Github",completed:false}
    ];

    const currentDate = new Date().toLocaleDateString();

    const completedTasks = tasks.filter(task => task.completed).length;
    const incompleteTasks = tasks.length - completedTasks;

    return(
        <div>
            <h3>{currentDate}</h3>

            <h1>Hello, {userName}!</h1>

            {isPremiumUser ? (
                <p>Thank you for being a premium member!</p>
            ):(
                <p>Upgrade to premium to enjoy exclusive features!</p>
            )}

            <h2>Task List</h2>

            <ul>
                {tasks.map((task,index)=> (
                    <li
                        key={index}
                        style={{color:task.completed ? "green" : "red"}}
                    >
                        {task.completed ? "✅" : "❌"} {task.taskName}
                    </li>
                ))}
            </ul>

            <p>Completed Tasks: {completedTasks}</p>
            <p>Incomplete Tasks: {incompleteTasks}</p>
        </div>
    );
}

export default DynamicDashboard;