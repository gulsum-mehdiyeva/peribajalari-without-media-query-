let tasks = [
    {id:sayi, title:string, done:false }
]
function addTask(task, callback) {
tasks.push(task);
callback();
}
function completeTask(id, callback) {
    let islemTamammi = false
    for(let i = 0; i<tasks.length; i++)
    if(tasks[i].id===id){
        tasks[i].done=true;
        islemTamammi = true
        callback()
        break;
    }
    if(islemTamammi === false) {console.log("Islem tamamlanamadi")}
}
function removeTask(id, callback) {
    let islemTamammi = false
    for(let k =0; k<tasks.length; k++) {
         if(tasks[k].id===id){
        tasks.splice(k, 1);
        islemTamammi = true
         callback()
            break;  
         }
    }
    if(islemTamammi === false) {
        console.log("islem tamamlanamadi")
    }
}
function listTasks(callback) {
    for( let z = 0; z<tasks.length; z++) {
    console.log(`${tasks[z].id} ile ${tasks[z].title} gorevi yapildi ve sonuc ${tasks[z].done}`)
    }
    callback()
}
addTask({id: 1, title: "Kitap oku", done: false}, function() {
    console.log("Görev eklendi. İşlem tamamlandı!");
});

completeTask(1, function() {
    console.log("Görev tamamlandı!");
});

removeTask(1, function() {
    console.log("Görev silindi. İşlem tamamlandı!");
});

listTasks(function() {
    console.log("Liste gösterildi!");
});
