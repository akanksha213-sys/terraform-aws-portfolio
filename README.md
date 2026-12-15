# terraform-aws-portfolio
An end-to-end AWS portfolio website deployment using Terraform (Infrastructure as Code). Automates S3 bucket provisioning, website file uploads, CloudFront distribution, Origin Access Control (OAC), and bucket policies to deliver a secure, scalable static website through AWS CloudFront.
# CloudPortfolio | AWS Infrastructure as Code

**An end-to-end AWS portfolio website deployment using Terraform.**

[![AWS](https://img.shields.io/badge/Cloud-AWS-orange?logo=amazonaws)](https://aws.amazon.com/)
[![Terraform](https://img.shields.io/badge/IaC-Terraform-7B42BC?logo=terraform)](https://www.terraform.io/)
[![Amazon S3](https://img.shields.io/badge/Storage-Amazon%20S3-569A31?logo=amazons3)](https://aws.amazon.com/s3/)
[![CloudFront](https://img.shields.io/badge/CDN-CloudFront-8C4FFF?logo=amazonaws)](https://aws.amazon.com/cloudfront/)


## Overview

CloudPortfolio is a personal portfolio website designed and deployed using Amazon Web Services (AWS), with the complete infrastructure provisioned through Terraform.

The primary objective of this project was to gain practical experience with Infrastructure as Code (IaC), AWS resource provisioning, cloud storage, content delivery, and infrastructure configuration.

Rather than manually creating resources through the AWS Management Console, I used Terraform to define and manage the infrastructure, including website file uploads and CloudFront distribution configuration.

## Architecture

The deployment follows an S3 and CloudFront architecture.

```text
              Website Visitor
                    |
                    v
             Amazon CloudFront
                    |
                    v
          Origin Access Control
                    |
                    v
               Amazon S3
            (Private Bucket)
                    |
                    v
             Static Website Files

        Terraform manages the AWS
         infrastructure and uploads
              website content.
```

## AWS Services and Components

| Service / Component | Implementation |
|---|---|
| Amazon S3 | Website file storage |
| Amazon CloudFront | Content delivery distribution |
| CloudFront OAC | Controlled access to S3 origin |
| S3 Bucket Policy | CloudFront origin access permissions |
| Terraform | Infrastructure provisioning |
| Terraform S3 Object Resources | Automated website file uploads |

## Terraform Implementation

The entire AWS infrastructure was provisioned using Terraform.

### 1. Infrastructure Provisioning
- Defined AWS resources using Terraform configuration files.
- Configured the AWS provider.
- Used input variables to make infrastructure configuration flexible.
- Used Terraform outputs to retrieve deployment information.

### 2. Amazon S3 Configuration
- Created an S3 bucket using Terraform.
- Managed website file uploads through Terraform.
- Configured bucket permissions through an S3 bucket policy.

### 3. Amazon CloudFront Configuration
- Created a CloudFront distribution.
- Configured Origin Access Control (OAC).
- Connected CloudFront to the S3 origin.
- Configured permissions for CloudFront to access the S3 bucket.

### 4. Infrastructure Management
Practised the Terraform workflow:

- `terraform init`
- `terraform plan`
- `terraform apply`
- `terraform output`

## Project Structure

```text
cloudportfolio-terraform-aws/
│
├── www/
│   └── Website source files
│
├── docs/
│   └── screenshots/
│       └── portfolio-deployment.png
│
├── main.tf
├── provider.tf
├── variable.tf
├── output.tf
├── .terraform.lock.hcl
├── .gitignore
└── README.md
```

### Terraform Configuration Files

| File | Purpose |
|---|---|
| `main.tf` | Defines AWS infrastructure resources |
| `provider.tf` | Configures the AWS provider |
| `variable.tf` | Defines input variables |
| `output.tf` | Exposes useful deployment outputs |
| `.terraform.lock.hcl` | Records provider dependency selections |

## Technology Stack

- **Cloud Platform:** Amazon Web Services
- **Infrastructure as Code:** Terraform
- **Cloud Storage:** Amazon S3
- **Content Delivery Network:** Amazon CloudFront
- **Origin Security:** CloudFront Origin Access Control
- **Frontend:** HTML, CSS, JavaScript
- **Version Control:** Git and GitHub

## Project Preview

![CloudPortfolio Deployment](docs/screenshots/portfolio-deployment.png)

## Key Learning Outcomes

Through this project, I gained practical experience in:

- Writing and organizing Terraform configuration files.
- Provisioning AWS resources through Infrastructure as Code.
- Working with Terraform variables and outputs.
- Managing S3 buckets and uploading website objects through Terraform.
- Configuring CloudFront distributions.
- Understanding Origin Access Control and S3 bucket policies.
- Managing dependencies and references between Terraform resources.
- Deploying and verifying a live cloud-hosted website.

## Future Improvements

- Automate infrastructure deployment through GitHub Actions.
- Configure a custom domain and HTTPS.
- Improve Terraform code organization using modules.
- Explore infrastructure monitoring and cost optimization.

## Author

**Akanksha Kushwaha**

Aspiring Cloud Engineer | AWS | Terraform | Infrastructure as Code


*Built as a hands-on project to strengthen practical AWS and Terraform skills.*
