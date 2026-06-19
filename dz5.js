//zav1
class Marker{
    constructor(color, fill){
        this.color = color;
        this.fill = fill;
    }
    write(text){
        let text2 = text.replaceAll(' ', '');
        if(this.fill>text2.length*0.5){
            this.fill-=text2.length*0.5;
            document.write(`<p style="color: ${this.color};">${text}</p>`);
        };
    }
}
class ReusableMarker extends Marker{
    Refill(amount){
        fill+=amount;
        if(fill>100){
            fill=100;
        }
    }
}
let m1 = new ReusableMarker("red", 100);
m1.write("tung");

//zav2
class ExtendedDate extends Date{
    constructor(x){
        super(x);
    }
    StringOut() {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
        
        let day = this.getDate();
        let month = months[this.getMonth()];
        return day + " " + month;
    }
    CheckFuture(date){
        if(date>this){
            return true;
        }
        else{
            return false;
        }
    }
    IsLeap() {
        let year = this.getFullYear();
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }
    GetNextDate() {
        let next = new ExtendedDate(this);
        next.setDate(this.getDate() + 1);
        return next;
    }
}
//zav3
class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    
    print() {
        return this.name + " - " + this.salary;
    }
}

let e1 = new Employee("John", 12);
let e2 = new Employee("Steve", 14);
let e3 = new Employee("Ben", 20);

let arr = [e1, e2, e3];

class EmpTable {
    constructor(table) {
        this.table = table;
    }
    
    getHtml() {
        let list = "<ul> ";
        for (let i = 0; i < this.table.length; i++) {
            list += `<li>${this.table[i].print()}</li>`;
        }
        list += "</ul>";
        return list;
    }
}
class StyledEmpTable extends EmpTable {
    constructor(x) {
        super(x);
    }
    getStyles() {
        return `
            <style>
                ul {
                    list-style-type: none;
                    padding: 0;
                    width: 200px;
                }
                li {
                    background-color: #f4f4f4;
                    margin: 5px 0;
                    padding: 10px;
                    border-left: 5px solid #007bff;
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                }
            </style>
        `;
    }
}
let t = new StyledEmpTable(arr);
document.write(t.getHtml());
