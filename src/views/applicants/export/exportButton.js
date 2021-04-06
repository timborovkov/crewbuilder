import React from 'react'
import { Button } from "@material-ui/core";
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import moment from 'moment'

export default ({csvData}) => {
    
    const fileName = 'teamExport';
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';

    csvData = Object.values(csvData).map((applicant)=>{
        return {
            'Name': applicant.name,
            'Email': applicant.email,
            'Phone': applicant.phone,
            'CV URL': applicant.cv_url,
            'Location': applicant.location,
            'Experience in years': applicant.experience_in_years,
            'Expected salary': applicant.expected_salary,
            'Github URL': applicant.github,
            'Linkedin URL': applicant.linkedin,
            'Website URL': applicant.website,
            'Hourly billing in EUR': applicant.hourly_billing,
            'Hours available per month': applicant.available_hours_per_month,
            'Date created': moment(new Date(applicant.date_created.seconds*1000)).format("DD.MM.YYYY HH.mm"),
            'Created manually?': applicant.createdManually,
            'Application stage': applicant.stage
        }
    });

    const exportToCSV = (csvData, fileName) => {
        const ws = XLSX.utils.json_to_sheet(csvData);
        const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], {type: fileType});
        FileSaver.saveAs(data, fileName + fileExtension);
    }

    return (
        <Button variant="contained" onClick={(e) => exportToCSV(csvData,fileName)}>Export</Button>
    )
}