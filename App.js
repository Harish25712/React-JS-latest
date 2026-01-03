
 /*  <div id="parent">
         <div id="child1">
             <h1>hi</h1>
             <h2>hellow</h2>
         </div>
          <div id="child2">
             <h3>namaste</h1>
             <h4>react</h2>
         </div>
    </div> */
    
    const heading = React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child1"},[
     React.createElement("h1",{},"hii"),  
     React.createElement("h2",{},"hellow"),
    ]),
    React.createElement("div",{id:"child2"},[
     React.createElement("h3",{},"namaste"),  
     React.createElement("h4",{},"react"),
    ])
])
    // console.log(heading); -> object
    const root = ReactDOM.createRoot(document.getElementById("root")) // The existing content inside root will be replaced by the content what u render now inside the root
    root.render(heading)

