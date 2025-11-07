// const heading = React.createElement("h1" , {id : "heading"} , "Namaste from ReactJS!")

// const root = ReactDOM.createRoot(document.getElementById('root'))
// root.render(heading)

const parent = React.createElement("div" , {id : "parent"} , 
    React.createElement("div" , {id : "child"} ,
        React.createElement("h1" , {} , "I am an H1 Tag :))")
    ) , 
) // React here is creating an object not any HTML Tags.

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(parent)