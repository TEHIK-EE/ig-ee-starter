window.artifactsTableData = {
  "en": {
    "labels": {
      "type":        "Type",
      "category":    "Category",
      "useGrouping": "Use grouping",
      "clearAll":      "Clear all",
      "linkToSection": "Link to this section",
      "headings":      "Headings",
      "headingsFull":  "Full",
      "headingsTitle": "Title",
      "headingsNone":  "None"
    },
    "groupDescriptions": {
      "-str-profile": "<p>These define constraints on FHIR resources for systems conforming to this implementation guide.</p>\n"
      ,"-str-extension": "<p>These define constraints on FHIR data types for systems conforming to this implementation guide.</p>\n"
      ,"-term-valueset": "<p>These define sets of codes used by systems conforming to this implementation guide.</p>\n"
      ,"-term-codesystem": "<p>These define new code systems used by systems conforming to this implementation guide.</p>\n"
      ,"-ex-example": "<p>These are example instances that show what data produced and consumed by systems conforming with this implementation guide might look like.</p>\n"
    },
    "rows": [
      { "p":1, "gid":"-str-profile", "g":"Structures: Resource Profiles", "n":"Clinical Observation", "i":"ee-clinical-observation", "t":"StructureDefinition", "u":"StructureDefinition-ee-clinical-observation.html", "r":"StructureDefinition/ee-clinical-observation", "d":"<p>An example profile for clinical observations.</p>" },
      { "p":2, "gid":"-str-extension", "g":"Structures: Extension Definitions", "n":"Body Position During Measurement", "i":"ee-body-position-extension", "t":"StructureDefinition", "u":"StructureDefinition-ee-body-position-extension.html", "r":"StructureDefinition/ee-body-position-extension", "d":"<p>Records the body position (e.g., sitting, standing) at the time of measurement.</p>" },
      { "p":3, "gid":"-term-valueset", "g":"Terminology: Value Sets", "n":"Body Position ValueSet", "i":"ee-body-position-vs", "t":"ValueSet", "u":"ValueSet-ee-body-position-vs.html", "r":"ValueSet/ee-body-position-vs", "d":"<p>ValueSet for body positions during clinical measurements.</p>" },
      { "p":3, "gid":"-term-valueset", "g":"Terminology: Value Sets", "n":"Observation Code ValueSet", "i":"ee-observation-code-vs", "t":"ValueSet", "u":"ValueSet-ee-observation-code-vs.html", "r":"ValueSet/ee-observation-code-vs", "d":"<p>Locally defined codes used for clinical observation types in the project.</p>" },
      { "p":4, "gid":"-term-codesystem", "g":"Terminology: Code Systems", "n":"Observation Code System", "i":"ee-observation-code-system", "t":"CodeSystem", "u":"CodeSystem-ee-observation-code-system.html", "r":"CodeSystem/ee-observation-code-system", "d":"<p>Locally defined code system for observation codes in the project.</p>" },
      { "p":5, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Clinical Observation Example", "i":"EEClinicalObservationExample", "t":"Observation", "u":"Observation-EEClinicalObservationExample.html", "r":"Observation/EEClinicalObservationExample", "d":"<p>Example of a clinical observation.</p>" },
      { "p":5, "gid":"-ex-example", "g":"Example: Example Instances", "n":"Example Patient", "i":"example", "t":"Patient", "u":"Patient-example.html", "r":"Patient/example", "d":"<p>A simple example of a FHIR Patient resource.</p>" }
    ]
  }
};
