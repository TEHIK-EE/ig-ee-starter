# TEHIK FHIR Implementation Guide starter
  
Starter project for creating new FHIR Implementation Guides (IG) in TEHIK-EE group.

The look of the IG (logo, colours, header) comes from [ig-template](https://github.com/TEHIK-EE/ig-template),
set by `template` in [ig.ini](ig.ini). To change the look, change the template, not the IG.

IG is published to: 
- https://github.tehik.ee/ig-ee-starter/
- https://build.fhir.org/ig/TEHIK-EE/ig-ee-starter/

Check out [index](input/pagecontent/index.md) on how to start working with this IG.

## Building locally
The repository intentionally contains no build scripts (`_genonce.sh`, `_updatePublisher.sh`, ...): the IG Publisher reports
scripts committed to an IG's repository as an error, and future versions will refuse to build such IGs. Scripts in the root
folder are git-ignored, so if you prefer them, get them from [HL7/ig-publisher-scripts](https://github.com/HL7/ig-publisher-scripts)
and keep them local.

Only an OCI container tool (e.g. docker, [Docker Desktop](https://www.docker.com/products/docker-desktop/) on Windows/macOS) is required.
Run the commands below from the repository root.

1. Download the latest IG Publisher (repeat to update it):

   Linux/macOS:
   ```bash
   curl -L https://github.com/HL7/fhir-ig-publisher/releases/latest/download/publisher.jar -o input-cache/publisher.jar --create-dirs
   ```
   Windows (PowerShell):
   ```powershell
   New-Item -ItemType Directory -Force input-cache | Out-Null; Invoke-WebRequest https://github.com/HL7/fhir-ig-publisher/releases/latest/download/publisher.jar -OutFile input-cache/publisher.jar
   ```

2. Build the IG (SUSHI runs automatically as part of the build):

   Linux/macOS:
   ```bash
   mkdir -p ~/.fhir/packages
   docker run --rm -it -w /workdir -v "$PWD":/workdir -v ~/.fhir:/home/publisher/.fhir hl7fhir/ig-publisher-base:latest java -jar input-cache/publisher.jar -ig . -tx https://term.tehik.ee/fhir/
   ```
   Windows (PowerShell):
   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.fhir\packages" | Out-Null
   docker run --rm -it -w /workdir -v "${PWD}:/workdir" -v "$env:USERPROFILE\.fhir:/home/publisher/.fhir" hl7fhir/ig-publisher-base:latest java -jar input-cache/publisher.jar -ig . -tx https://term.tehik.ee/fhir/
   ```

When build is successful, a static site is generated in the output folder. Open `output/index.html` in your browser to see it.
Check `output/qa.html` for errors and warnings.

## Publishing
IG is automatically built and published on every commit to the repository. There are two ways to publish the IG:

### Via GitHub Pages
Requirements:
- [ghbuild.yml](.github/workflows/ghbuild.yml) file is present in the repository.
- GitHub Pages is enabled for the repository, with the source set to the `gh-pages` branch.

Using GitHub Actions, the static site is automatically published to the `https://github.tehik.ee/<project-id>` site.
Branches will be published to `https://github.tehik.ee/<project-id>/branches/<branch-name>` site. 

### Via FHIR auto-build
Requirements: https://github.com/FHIR/auto-ig-builder/blob/master/README.md 

Using FHIR auto-build, the static site is automatically published to the `https://build.fhir.org/ig/TEHIK-EE/<project-id>` site.
