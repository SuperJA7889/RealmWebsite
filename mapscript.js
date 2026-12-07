var renderedPositions = [[0,0],[0,100],[100,0]]
var renderedSizes = [[50,50],[50,50],[50,50]]
var renderedImages = ["../Images/ScratchCat.png"]
var renderedObjects = []

var LookPosition = [0,0]
var zoom = 1;
const zoomFactor = 0.9;

var screenWidth = window.innerWidth
var screenHeight = window.innerHeight

const testElement = document.createElement("button")

document.body.style.overflow = "hidden";

//Rendered Objects Handling

function clearRenderedObjects()
{
    for (let i = 0; i < renderedObjects.length; i++)
    {
        renderedObjects[i].remove()
    }
}

function UpdateRenderedObjects()
{
    clearRenderedObjects()
    for (let i = 0; i < renderedPositions.length; i++)
    {
        console.log("dava" + i.toString())
        newObject = document.createElement("img");

        var image = renderedImages[i];

        if (image == null)
        {
            image = "../Images/ScratchCat.png"
        }
        newObject.src = image;
        newObject.style.height = (renderedSizes[i][1] / zoom).toString() + "px"
         newObject.style.width = (renderedSizes[i][0] / zoom).toString() + "px"
        
        document.body.append(newObject)
        renderedObjects[i] = newObject
        
        
    }
}

function updatePositions(){
   // console.log(renderedObjects)
    for (let i = 0; i < renderedObjects.length; i++)
    {
        pos = renderedPositions[i]
       // console.log(pos)
        newObject = renderedObjects[i]
        newObject.style.position = "absolute";
        
       // newObject.style.transformOrigin = "center center";
        
        newObject.style.left = ( (pos[0] - LookPosition[0])/zoom + screenWidth / 2 - newObject.width / 2).toString() + "px"
        newObject.style.top = (screenHeight - newObject.height / 2 - ( pos[1] - LookPosition[1])/zoom - screenHeight / 2).toString() + "px"
        newObject.style.height = (renderedSizes[i][1] / zoom).toString() + "px"
         newObject.style.width = (renderedSizes[i][0] / zoom).toString() + "px"
        // - ( pos[1] - LookPosition[1])
       // console.log(newObject.style)
    }
}

function FullResetRenderedObjects()
{
    UpdateRenderedObjects()
    updatePositions()
}

//End of rendered objects handling

var mousePos =  [0,0]

document.addEventListener("mousemove",function(event)
{
    
    mousePos = [event.clientX,event.clientY]
    
})

var controllingMap = false
var oldMousePosition = [0,0]
var oldLookPosition = [0,0]

document.addEventListener("mousedown",function()
{
    controllingMap = true
    oldMousePosition = mousePos
    oldLookPosition = LookPosition
})

document.addEventListener("mouseup",function()
{
    controllingMap = false
})

window.addEventListener('wheel', function(event)
{
    console.log(event.deltaY)
    zoom = zoom * Math.pow(zoomFactor,-event.deltaY / 100)
});

function loop(timestamp) {
  // Your per-frame logic here
//   console.log("Running every frame");
  
  // Schedule the next frame
  if (controllingMap)
  { 
    screenWidth = window.innerWidth
    screenHeight = window.innerHeight

    console.log("----")
    console.log(LookPosition[0])
    console.log(LookPosition[1])
    difMouse = [(mousePos[0] - oldMousePosition[0]) * zoom,(mousePos[1] - oldMousePosition[1]) * zoom]
    LookPosition = [oldLookPosition[0] - difMouse[0],oldLookPosition[1] + difMouse[1]]
   
    }
    document.getElementById("posShow").innerText = Math.round(LookPosition[0] + (mousePos[0] - screenWidth / 2) * zoom).toString() + "," + Math.round(LookPosition[1] - (mousePos[1] - screenHeight / 2) * zoom).toString() + " (" + zoom + ")";
  
   updatePositions()
  requestAnimationFrame(loop);
}

FullResetRenderedObjects()

// Start the loop
requestAnimationFrame(loop);


