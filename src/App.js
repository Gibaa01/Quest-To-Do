import AddQuest from "./AddQuest";


function App() {
  
  function saveAddQuest(title){
    console.log(title);
  }
  return (
   <div className="flex h-screen justify-center items-center">
    <div className='card w-[80%] lg:w-[50%] h-[70%] shadow-md rounded-sm transform ease-out durations-300 items-center p-10 gap-5'>
      <h1 className='text-x1 font-work font-bold w-fit text-center'>
        Quest To Do
      </h1>
      <AddQuest saveAddQuest={saveAddQuest}/>
    </div>


  </div>);
 
}

export default App;
