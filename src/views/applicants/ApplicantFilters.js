import React, { useState, useEffect } from "react";

import { Grid, TextField, Chip, Button } from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward';

const ApplicantFilters = (props) => {
  const { applicants, setFilteredApplicants, skills, languages } = props;

  const [newSkillFilterAdd, setNewSkillFilterAdd] = useState("");
  const [skillFilter, setSkillFilter] = useState([]);
  const [skillOptions, setSkillOptions] = useState([]);

  const [newLanguageFilterAdd, setNewLanguageFilterAdd] = useState("");
  const [languageFilter, setLanguageFilter] = useState([]);
  const [languageOptions, setLanguageOptions] = useState([]);

  const [filtersHide, setFiltersHide] = useState(true);

  const [filters, setFilters] = useState({
    query: "",
    minSalary: 0,
    maxSalary: 10000,
    minHourly: 0,
    maxHourly: 200,
    minHours: 0,
    maxHours: 250,
    minYears: 0,
    maxYears: 100,
  });

  useEffect(() => {
    var newSkillOptions = [];
    Object.keys(skills).map((objectKey) => {
      newSkillOptions.push({ title: skills[objectKey].title, key: objectKey });
      return true;
    });
    setSkillOptions(newSkillOptions);

    var newLanguageOptions = [];
    Object.keys(languages).map((objectKey) => {
      newLanguageOptions.push({
        title: languages[objectKey].title,
        key: objectKey,
      });
      return true;
    });
    setLanguageOptions(newLanguageOptions);
  }, [skills, languages]);

  const changeFilter = (query, type) => {
    var newFilters = { ...filters };

    if (type !== "skills" && type !== "languages") {
      newFilters[type] = query;
      setFilters(newFilters);
    }

    var newApplicants = {};
    Object.keys(applicants).map((objectKey) => {
      var value = applicants[objectKey];
      if (value.name.toUpperCase().includes(newFilters.query.toUpperCase())) {
        if (value.expected_salary > newFilters.minSalary) {
          if (value.expected_salary < newFilters.maxSalary) {
            if (value.hourly_billing > newFilters.minHourly) {
              if (value.hourly_billing < newFilters.maxHourly) {
                if (value.available_hours_per_month > newFilters.minHours) {
                  if (value.available_hours_per_month < newFilters.maxHours) {
                    if (value.experience_in_years > newFilters.minYears) {
                      if (value.experience_in_years < newFilters.maxYears) {
                        newApplicants[objectKey] = value;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return true;
    });

    var skillsToUse = [];
    if (type === "skills") {
      skillsToUse = query;
    } else {
      skillsToUse = skillFilter;
    }

    var languagesToUse = [];
    if (type === "languages") {
      languagesToUse = query;
    } else {
      languagesToUse = languageFilter;
    }

    var newApplicants2 = {};
    if (skillsToUse.length > 0 && Object.keys(newApplicants).length > 0) {
      console.log("filtering skills");
      Object.keys(newApplicants).map((valueKey) => {
        var value = newApplicants[valueKey];
        var match = true;
        skillsToUse.map((skillKey) => {
          if (!value.skills.includes(skillKey)) match = false;
          return true;
        });
        if (match) {
          newApplicants2[valueKey] = value;
        }
        return true;
      });
    }

    var newApplicants3 = {};
    var currentAppicantList = {};

    if (skillsToUse.length > 0) {
      currentAppicantList = newApplicants2;
    } else {
      currentAppicantList = newApplicants;
    }

    if (
      Object.keys(currentAppicantList).length > 0 &&
      languagesToUse.length > 0
    ) {
      console.log("filtering languages");
      Object.keys(currentAppicantList).map((valueKey) => {
        var value = currentAppicantList[valueKey];
        var match = true;
        languagesToUse.map((languageKey) => {
          if (!value.languages.includes(languageKey)) match = false;
          return true;
        });
        if (match) {
          newApplicants3[valueKey] = value;
        }
        return true;
      });
      currentAppicantList = newApplicants3;
    }

    setFilteredApplicants(currentAppicantList);

    return true;
  };

  const addSkillFilter = (skillId) => {
    if (!skillFilter.includes(skillId)) {
      var newSkillFilter = [...skillFilter];
      newSkillFilter.push(skillId);
      setSkillFilter(newSkillFilter);
      changeFilter(newSkillFilter, "skills");
    }
  };
  const addLanguageFilter = (languageId) => {
    if (!languageFilter.includes(languageId)) {
      var newLanguageFilter = [...languageFilter];
      newLanguageFilter.push(languageId);
      setLanguageFilter(newLanguageFilter);
      changeFilter(newLanguageFilter, "languages");
    }
  };
  const removeSkillFilter = (skillId) => {
    var newSkillFilter = [...skillFilter];
    newSkillFilter = newSkillFilter.filter((e) => e !== skillId);
    setSkillFilter(newSkillFilter);
    changeFilter(newSkillFilter, "skills");
  };
  const removeLanguageFilter = (languageId) => {
    var newLanguageFilter = [...languageFilter];
    newLanguageFilter = newLanguageFilter.filter((e) => e !== languageId);
    setLanguageFilter(newLanguageFilter);
    changeFilter(newLanguageFilter, "languages");
  };

  return (
    <Grid container style={{ paddingBottom: 20 }}>
      <Grid item xs={12} style={{ paddingBottom: 15 }}>
        <TextField
          label="Search"
          variant="outlined"
          fullWidth
          value={filters.query}
          onChange={(e) => changeFilter(e.target.value, "query")}
        />
      </Grid>
      <Grid item xs={12} hidden={!filtersHide}>
        <Button
          variant="contained"
          color="default"
          onClick={() => setFiltersHide(false)}
          endIcon={<ArrowDownwardIcon />}
        >
          Show filters
        </Button>
      </Grid>
      <Grid item xs={12} hidden={filtersHide}>
        <Grid container>
          <Grid item md={6}>
            <p>Expected monthly wage €</p>
            <Grid container>
              <Grid item xs={6}>
                <TextField
                  label="Min"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.minSalary}
                  onChange={(e) => changeFilter(e.target.value, "minSalary")}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Max"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.maxSalary}
                  onChange={(e) => changeFilter(e.target.value, "maxSalary")}
                />
              </Grid>
            </Grid>
            <br />
            <p>Expected hourly billing €</p>
            <Grid container>
              <Grid item xs={6}>
                <TextField
                  label="Min"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.minHourly}
                  onChange={(e) => changeFilter(e.target.value, "minHourly")}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Max"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.maxHourly}
                  onChange={(e) => changeFilter(e.target.value, "maxHourly")}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item md={6}>
            <p>Available hours monthly</p>
            <Grid container>
              <Grid item xs={6}>
                <TextField
                  label="Min"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.minHours}
                  onChange={(e) => changeFilter(e.target.value, "minHours")}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Max"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.maxHours}
                  onChange={(e) => changeFilter(e.target.value, "maxHours")}
                />
              </Grid>
            </Grid>
            <br />
            <p>Experience in years</p>
            <Grid container>
              <Grid item xs={6}>
                <TextField
                  label="Min"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.minYears}
                  onChange={(e) => changeFilter(e.target.value, "minYears")}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label="Max"
                  type="number"
                  variant="outlined"
                  fullWidth
                  value={filters.maxYears}
                  onChange={(e) => changeFilter(e.target.value, "maxYears")}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item md={6} style={{paddingTop: 10}}>
            <p>Skills</p>
            <Grid container>
              <Grid item xs={9}>
                <Autocomplete
                  value={newSkillFilterAdd}
                  onChange={(event, newValue) => {
                    setNewSkillFilterAdd(newValue);
                  }}
                  getOptionSelected={(option, value) => true}
                  options={skillOptions}
                  getOptionLabel={(option) => {
                    if (option.title === undefined) {
                      return "";
                    } else {
                      return option.title;
                    }
                  }}
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Skills filter"
                      variant="outlined"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={3} style={{paddingLeft: 10, paddingRight: 10}}>
                <Button
                  variant="contained"
                  color="primary"
                  style={{ height: "100%", width: "100%" }}
                  onClick={() => addSkillFilter(newSkillFilterAdd.key)}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
            <ul
              style={{
                display: "flex",
                flexWrap: "wrap",
                listStyle: "none",
                margin: 0,
                padding: 0,
                marginTop: 10,
              }}
            >
              {skillFilter.map((key) => {
                return (
                  <li key={key} style={{ padding: 5 }}>
                    <Chip
                      label={skills[key].title}
                      onDelete={() => removeSkillFilter(key)}
                    />
                  </li>
                );
              })}
            </ul>
          </Grid>
          <Grid item md={6} style={{paddingTop: 10}}>
            <p>Languages</p>
            <Grid container>
              <Grid item xs={9}>
                <Autocomplete
                  value={newLanguageFilterAdd}
                  onChange={(event, newValue) => {
                    setNewLanguageFilterAdd(newValue);
                  }}
                  getOptionSelected={(option, value) => true}
                  options={languageOptions}
                  getOptionLabel={(option) => {
                    if (option.title === undefined) {
                      return "";
                    } else {
                      return option.title;
                    }
                  }}
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Languages filter"
                      variant="outlined"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={3} style={{paddingLeft: 10, paddingRight: 10}}>
                <Button
                  variant="contained"
                  color="primary"
                  style={{ height: "100%", width: "100%" }}
                  onClick={() => addLanguageFilter(newLanguageFilterAdd.key)}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
            <ul
              style={{
                display: "flex",
                flexWrap: "wrap",
                listStyle: "none",
                margin: 0,
                padding: 0,
                marginTop: 10,
              }}
            >
              {languageFilter.map((key) => {
                return (
                  <li key={key} style={{ padding: 5 }}>
                    <Chip
                      label={languages[key].title}
                      onDelete={() => removeLanguageFilter(key)}
                    />
                  </li>
                );
              })}
            </ul>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default ApplicantFilters;
