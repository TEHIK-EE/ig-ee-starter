# Observation Code ValueSet - TEHIK FHIR IG Starter v0.1.0

## ValueSet: Observation Code ValueSet 

 **References** 

* [Clinical Observation](StructureDefinition-ee-clinical-observation.md)

### Logical Definition (CLD)

 

### Expansion

-------

 [Description of the above table(s)](http://build.fhir.org/ig/FHIR/ig-guidance/readingIgs.html#terminology). 



## Resource Content

```json
{
  "resourceType" : "ValueSet",
  "id" : "ee-observation-code-vs",
  "url" : "https://fhir.ee/tools/ValueSet/ee-observation-code-vs",
  "version" : "0.1.0",
  "name" : "EEObservationCodeVS",
  "title" : "Observation Code ValueSet",
  "status" : "active",
  "experimental" : false,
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
  "description" : "Locally defined codes used for clinical observation types in the project.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "EE",
      "display" : "Estonia"
    }]
  }],
  "compose" : {
    "include" : [{
      "system" : "https://fhir.ee/tools/CodeSystem/ee-observation-code-system"
    }]
  }
}

```
