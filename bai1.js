const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhập số phần tử n (0 < n <= 50): ", function (n) {
    n = Number(n);

    // Kiểm tra n hợp lệ
    if (!Number.isInteger(n) || n <= 0 || n > 50) {
        console.log("n không hợp lệ!");
        rl.close();
        return;
    }

    rl.question(`Nhập ${n} số nguyên, cách nhau bởi dấu cách: `, function (input) {
        let arr = input.trim().split(" ").map(Number);

        if (arr.length !== n || arr.some(x => !Number.isInteger(x))) {
            console.log("Dữ liệu mảng không hợp lệ!");
            rl.close();
            return;
        }

        console.log("Mảng vừa nhập:", arr);

        let sum = 0;
        let count = 0;

        for (let i = 0; i < arr.length; i++) {
            if (i % 2 === 0 && arr[i] % 2 !== 0) {
                sum += arr[i];
                count++;
            }
        }

        if (count === 0) {
            console.log("Không có số lẻ ở vị trí chẵn!");
        } else {
            let avg = sum / count;
            console.log("Trung bình cộng các số lẻ ở vị trí chẵn:", avg);
        }

        rl.close();
    });
});
