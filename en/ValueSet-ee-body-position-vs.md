# Body Position ValueSet - TEHIK FHIR IG Starter v0.1.0

## ValueSet: Body Position ValueSet 

 **References** 

* [Body Position During Measurement](StructureDefinition-ee-body-position-extension.md)

### Logical Definition (CLD)

 

### Expansion

-------

 [Description of the above table(s)](http://build.fhir.org/ig/FHIR/ig-guidance/readingIgs.html#terminology). 



## Resource Content

```json
{
  "resourceType" : "ValueSet",
  "id" : "ee-body-position-vs",
  "url" : "https://fhir.ee/tools/ValueSet/ee-body-position-vs",
  "version" : "0.1.0",
  "name" : "EEBodyPositionVS",
  "title" : "Body Position ValueSet",
  "status" : "active",
  "date" : "2026-12-07T08:39:10+00:00",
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
  "description" : "ValueSet for body positions during clinical measurements.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "EE",
      "display" : "Estonia"
    }]
  }],
  "compose" : {
    "include" : [{
      "system" : "http://snomed.info/sct",
      "concept" : [{
        "code" : "33586001",
        "display" : "Sitting position"
      },
      {
        "code" : "10904000",
        "display" : "Standing position"
      },
      {
        "code" : "110483000",
        "display" : "Lying position"
      }]
    }]
  }
}

```
