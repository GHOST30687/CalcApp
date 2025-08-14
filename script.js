const display = document.getElementById("display");
let historyLog = [];

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        if (Number(display.value) === 2) {
            window.alert("بشرفك ما تعرف تحسب!؟");
            return;
        }

        const result = eval(display.value);
        historyLog.push(`${display.value} = ${result}`);
        display.value = result;

    } catch (error) {
        display.value = "Error";
        setTimeout(() => {display.value = "";}, 1000);

 
    }
}

function history() {
        if(historyLog.length === 0){
        alert("لا يوجد أي تاريخ لك في هذه الالة الحاسبة")
        return;
    }

    window.alert(`تاريخ العمليات:\n\n${historyLog.join("\n")}`);

}

function deletHistory() {
    try{
    historyLog.length = 0;
    if(historyLog.length === 0){
        alert("تم حذف التاريخ بالكامل")
    }
} catch(error){
    alert("حدث خطأ ما, لم يتم حذف التاريخ")
}


}
