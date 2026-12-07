# Clinical Observation Example - TEHIK FHIR IG Starter v0.1.0

## Example Observation: Clinical Observation Example

Profile: [Clinical Observation](StructureDefinition-ee-clinical-observation.md)

**Body Position During Measurement**: Sitting position

**status**: Final

**category**: Vital Signs

**code**: Body Temperature

**subject**: [John Doe Male, DoB: 1980-01-01](Patient-example.md)

**effective**: 2025-05-01 14:30:00+0000

**value**: 37.5 °C (Details: UCUM codeCel = 'Cel')



## Resource Content

```json
{
  "resourceType" : "Observation",
  "id" : "EEClinicalObservationExample",
  "meta" : {
    "profile" : ["https://fhir.ee/tools/StructureDefinition/ee-clinical-observation"]
  },
  "extension" : [{
    "url" : "https://fhir.ee/tools/StructureDefinition/ee-body-position-extension",
    "valueCodeableConcept" : {
      "coding" : [{
        "system" : "http://snomed.info/sct",
        "code" : "33586001",
        "display" : "Sitting position"
      }]
    }
  }],
  "status" : "final",
  "category" : [{
    "coding" : [{
      "system" : "http://terminology.hl7.org/CodeSystem/observation-category",
      "code" : "vital-signs"
    }]
  }],
  "code" : {
    "coding" : [{
      "system" : "https://fhir.ee/tools/CodeSystem/ee-observation-code-system",
      "code" : "temperature",
      "display" : "Body Temperature"
    }]
  },
  "subject" : {
    "reference" : "Patient/example"
  },
  "effectiveDateTime" : "2025-05-01T14:30:00Z",
  "valueQuantity" : {
    "value" : 37.5,
    "unit" : "°C",
    "system" : "http://unitsofmeasure.org",
    "code" : "Cel"
  }
}

```
