# Observation Code System - TEHIK FHIR IG Starter v0.1.0

## CodeSystem: Observation Code System 

This Code system is referenced in the definition of the following value sets:

* [Observation Code ValueSet](ValueSet-ee-observation-code-vs.md)

-------

 [Description of the above table(s)](http://build.fhir.org/ig/FHIR/ig-guidance/readingIgs.html#terminology). 



## Resource Content

```json
{
  "resourceType" : "CodeSystem",
  "id" : "ee-observation-code-system",
  "url" : "https://fhir.ee/tools/CodeSystem/ee-observation-code-system",
  "version" : "0.1.0",
  "name" : "EEObservationCodeSystem",
  "title" : "Observation Code System",
  "status" : "draft",
  "date" : "2026-12-04T12:03:31+00:00",
  "publisher" : "TEHIK",
  "contact" : [{
    "name" : "TEHIK",
    "telecom" : [{
      "system" : "url",
      "value" : "https://www.tehik.ee"
    },
    {
      "system" : "email",
      "value" : "fhir@tehik.ee"
    }]
  },
  {
    "name" : "TEHIK Andmekorraldus",
    "telecom" : [{
      "system" : "email",
      "value" : "andmekorraldus@tehik.ee",
      "use" : "work"
    }]
  }],
  "description" : "Locally defined code system for observation codes in the project.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "EE",
      "display" : "Estonia"
    }]
  }],
  "content" : "complete",
  "count" : 2,
  "concept" : [{
    "code" : "temperature",
    "display" : "Body Temperature"
  },
  {
    "code" : "blood-pressure",
    "display" : "Blood Pressure"
  }]
}

```
