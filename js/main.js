const formPage= document.querySelector('#form_page');
const name= document.querySelector('#name');
const email= document.querySelector('#email');
const btn= document.querySelector('.btn');
const message= document.querySelectorAll('.msg')[0];
const message2= document.querySelectorAll('.msg')[1];
const users= document.querySelector('#users');
const darkmode= document.querySelector('.darkMode');
// const lightmode=document.querySelector('.container');
const body=document.querySelector('body');





formPage.addEventListener('submit', (e)=>{
    e.preventDefault()
    if(name.value===''){
      message.innerHTML='Name is Required';

       setInterval(()=>{
       message.remove();
     }, 5000);
    }if(email.value===''){
        message2.innerHTML='Email is Required';

          setInterval(()=>{
        message2.remove()
      }, 5000);
    }else if(email.value==='' || name.value===''){
        return
    }
    else{
    
      const li= document.createElement('li');
     li.innerHTML=`${name.value}  ${email.value}`;
      users.appendChild(li)
     name.value= '';
     email.value= '';
    }
    
    // if(email.value===''){
    //      message2.innerHTML='Email is Required';

    //      setInterval(()=>{
    //    message2.remove()
    //  }, 5000);
    //  }else{
      

    //    const li= document.createElement('li');
    //  li.innerHTML=`${name.value}  ${email.value}`;
    //   users.appendChild(li)
    //  name.value= '';
    //  email.value= '';
    //  }

  
})


darkmode.addEventListener('click', ()=>{
  if( darkmode.innerHTML==='DarkMode'){
     darkmode.innerHTML="LightMode"
     body.classList.add('bg-dark')
  }else{
    darkmode.innerHTML='DarkMode'
    body.classList.remove('bg-dark')
  }
  
 
})