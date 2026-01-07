//attribution not requried, but appreciated. - Lachlainn Anna Hayes

function getFinancialYearStart(date){ //this is to get the first day of the tax year. 
    var month= date.getMonth();
    var day = date.getDate();
    var year = date.getUTCFullYear();
    if(((day < 6) && (month == 3))||(month < 3)){ //this melted my brain. Checks it's either before April, or if it's in April it's before the 6th.
        return(new Date(year - 1, 3, 6)); // returns last year's april 6th
    }
    return(new Date(year, 3, 6)); // returns this year's april 6th
}

function getUKFWeek(date){ 
    var dateFrom = getFinancialYearStart(date); //grabs the first of april for the financial year of that date
    var dateTo = date; //wow this could just be removed, huh
    var dateDiff = dateTo - dateFrom; //gets date difference between those two dates. this will return as milliseconds
    var daysSince = Math.floor(dateDiff / 86400000); //gets the number of days by dividing it by milliseconds in a day. math.floor rounds down.
    var weeksSince = (daysSince / 7); //divides by number of days in a week
    return Math.floor(weeksSince + 1)
}

console.log(getUKFWeek(new Date()))
