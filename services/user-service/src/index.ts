function greetBorrower(name: string, loanAmount: number): string {

    return `Welcome to Exoda ,${name} ! Requested Loan: $ ${loanAmount}`;

}


console.log(greetBorrower("Imaad", 5000))