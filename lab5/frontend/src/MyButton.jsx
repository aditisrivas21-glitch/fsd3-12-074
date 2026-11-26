import React from 'react'

const MyButton = () => {

    let click= 0;
    function handleClick(){
        // alert("Button Clicked ");
        click++;
        console.log("Button Clicked ",click," times");
    }
  return (
    <div>
      <p> Click on the Button</p>
      <h2>Button Clicked: {click}</h2>
      <button onClick={handleClick}>Click Me!</button>
    </div>
  );
}

export default MyButton
