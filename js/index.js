burger= document.querySelector('.burger')
navbar= document.querySelector('.navbar')
navlist = document.querySelector('.nav-list')

rightnav= document.querySelector('.right-nav')

burger.addEventListener('click',()=>{
    rightnav.classList.toggle('v-class-resp')
    navlist.classList.toggle('v-class-resp')
    navbar.classList.toggle('h-nav-resp')




})

{/* <script>
var navbar= document.getElementById("navbar")
function showMenu(){
    navbar.style.right ="0";
}
function hideMenu(){
    navbar.style.right ="-200";
}
</script> */}