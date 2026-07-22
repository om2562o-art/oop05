class FitnessProfile{
    private _weight: number = 0;
    private _height: number = 0;

    get weight(){
        return this._weight;
    }
    set weight(value: number){
        if(value > 0){
            this._weight = value;
            console.log("กำหนดน้ำหนักเป็น ",value);
        }else{
            console.log("ค่าน้ำหนักต้องเป็นตัวเลขที่มากกว่า 0");
        }
    }

    get height(){
        return this._height;
    }
    set height(value: number){
        if(value > 0){
            this._height = value;
            console.log("กำหนดส่วนสูงเป็น ",value);
        }else{
            console.log("ค่าส่วนสูงต้องเป็นตัวเลขที่มากกว่า 0");
        }
    }

    get bmi(){
        return this._weight / (this._height * this._height);
    }
}

const profile = new FitnessProfile();
profile.weight = 70;
profile.height = 1.75;
console.log("ค่า BMI ขณะนี้ ",profile.bmi);