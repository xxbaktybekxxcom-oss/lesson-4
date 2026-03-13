const sub_Array = ["физика", "химия", "геометрия", "алгебра","география"]
console.log(sub_Array)
const count_subject = document.querySelector(".count") 
const sub = document.querySelector(".sub")
const sort_btn =document.querySelector(".sort_btn")

count_subject.textContent = `Количество предметов: ${sub_Array.length}`
function render(){ 
    const sub_html = sub_Array.map((s)=> {
        return`
        <li class="sub">${s}<li>
        `
    })
    sub.innerHTML = sub_html.join("")
}
render()
sort_btn.addEventListener("click",function (){
    sub_Array.sort((a,b)=> a.localeCompare(b))
    render()
})

