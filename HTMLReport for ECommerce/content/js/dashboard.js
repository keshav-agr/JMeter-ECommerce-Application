/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.926, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.83, 500, 1500, "Axis Bank"], "isController": false}, {"data": [1.0, 500, 1500, "Loans"], "isController": false}, {"data": [1.0, 500, 1500, "Deposits"], "isController": false}, {"data": [0.9166666666666666, 500, 1500, "Customer FeedBack"], "isController": false}, {"data": [0.9807692307692307, 500, 1500, "Payments"], "isController": false}, {"data": [0.8857142857142857, 500, 1500, "Chatbot"], "isController": false}, {"data": [0.9204545454545454, 500, 1500, "Your Basket"], "isController": false}, {"data": [0.868421052631579, 500, 1500, "ScoreBoard"], "isController": false}, {"data": [0.9821428571428571, 500, 1500, "Offers-Rewards"], "isController": false}, {"data": [0.9324324324324325, 500, 1500, "About Us"], "isController": false}, {"data": [1.0, 500, 1500, "Forex"], "isController": false}, {"data": [0.9230769230769231, 500, 1500, "HomePage"], "isController": false}, {"data": [0.9571428571428572, 500, 1500, "Photo Wall"], "isController": false}, {"data": [1.0, 500, 1500, "Investments"], "isController": false}, {"data": [0.9857142857142858, 500, 1500, "Insurance"], "isController": false}, {"data": [0.95, 500, 1500, "Learning Hub"], "isController": false}, {"data": [0.9, 500, 1500, "Search"], "isController": false}, {"data": [0.9736842105263158, 500, 1500, "Accounts"], "isController": false}, {"data": [1.0, 500, 1500, "Cards"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 750, 0, 0.0, 249.57333333333307, 85, 1409, 170.0, 607.0, 658.0, 1180.6600000000003, 0.4873436845131924, 219.25061999254365, 0.059285866870701226], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Axis Bank", 150, 0, 0.0, 360.48666666666696, 85, 1409, 157.0, 802.4000000000003, 1174.3499999999995, 1388.0900000000004, 3.6667644470519214, 2605.5863920260094, 0.42253730932824873], "isController": false}, {"data": ["Loans", 25, 0, 0.0, 170.56, 106, 373, 145.0, 311.4000000000001, 362.79999999999995, 373.0, 0.6372186679580966, 505.6164602741952, 0.07654091421762292], "isController": false}, {"data": ["Deposits", 28, 0, 0.0, 150.42857142857142, 88, 362, 128.0, 294.20000000000005, 344.4499999999999, 362.0, 0.7087172218284905, 468.95456695479396, 0.08720543940467752], "isController": false}, {"data": ["Customer FeedBack", 42, 0, 0.0, 271.57142857142856, 161, 1129, 184.0, 618.5, 675.0000000000001, 1129.0, 1.1756473058082575, 12.488300384884534, 0.14465972708187544], "isController": false}, {"data": ["Payments", 26, 0, 0.0, 189.3846153846154, 111, 748, 143.0, 306.2, 596.7999999999994, 748.0, 0.5892751915144372, 438.1124708195458, 0.07250847083087802], "isController": false}, {"data": ["Chatbot", 35, 0, 0.0, 291.4285714285714, 156, 932, 173.0, 613.0, 814.3999999999994, 932.0, 0.9636033258080502, 10.236618388992897, 0.11856837798028742], "isController": false}, {"data": ["Your Basket", 44, 0, 0.0, 272.5, 150, 1164, 178.0, 623.5, 714.75, 1164.0, 1.2354345079320512, 13.12517548785624, 0.15201635546820158], "isController": false}, {"data": ["ScoreBoard", 38, 0, 0.0, 296.1842105263159, 154, 658, 179.5, 623.3, 630.4499999999999, 658.0, 1.202607759984809, 12.775482229887968, 0.14797712671688082], "isController": false}, {"data": ["Offers-Rewards", 28, 0, 0.0, 180.57142857142853, 93, 874, 144.5, 253.4, 596.3499999999983, 874.0, 0.6476534129021811, 478.8810820510374, 0.0834865727569218], "isController": false}, {"data": ["About Us", 37, 0, 0.0, 252.24324324324326, 166, 622, 181.0, 611.6, 619.3, 622.0, 1.1446249033255993, 12.159766531322505, 0.1408425174013921], "isController": false}, {"data": ["Forex", 33, 0, 0.0, 171.5151515151515, 100, 404, 138.0, 336.0, 385.0999999999999, 404.0, 0.7540616502524964, 574.1804131772274, 0.09057576462993853], "isController": false}, {"data": ["HomePage", 39, 0, 0.0, 265.7948717948718, 160, 733, 176.0, 622.0, 635.0, 733.0, 1.1329963395502878, 12.03746196110046, 0.13941165896810181], "isController": false}, {"data": ["Photo Wall", 35, 0, 0.0, 226.60000000000002, 163, 658, 174.0, 433.99999999999955, 629.1999999999998, 658.0, 1.1880919243694625, 12.62208440120167, 0.14619099850639872], "isController": false}, {"data": ["Investments", 30, 0, 0.0, 148.66666666666669, 90, 348, 135.5, 264.20000000000016, 308.94999999999993, 348.0, 0.6871907641561297, 544.5368513205516, 0.08589884551951622], "isController": false}, {"data": ["Insurance", 35, 0, 0.0, 164.9714285714286, 102, 900, 134.0, 209.59999999999997, 415.19999999999743, 900.0, 0.8448800270361608, 630.8855417642302, 0.10478492522811761], "isController": false}, {"data": ["Learning Hub", 30, 0, 0.0, 227.06666666666666, 104, 728, 155.5, 580.3000000000004, 686.1999999999999, 728.0, 0.6875529988769967, 550.4744697605596, 0.08728700181055622], "isController": false}, {"data": ["Search", 30, 0, 0.0, 271.7, 160, 625, 188.5, 616.0, 621.7, 625.0, 0.8927242969796162, 9.482754612408868, 0.10984693497991371], "isController": false}, {"data": ["Accounts", 38, 0, 0.0, 205.1315789473684, 94, 1136, 143.5, 348.90000000000003, 584.0499999999984, 1136.0, 0.874951071815063, 684.636666853745, 0.10765999516474409], "isController": false}, {"data": ["Cards", 27, 0, 0.0, 130.2962962962963, 100, 196, 120.0, 170.39999999999998, 189.59999999999997, 196.0, 0.6898489997189504, 522.5937274441733, 0.0828627216459286], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 750, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
