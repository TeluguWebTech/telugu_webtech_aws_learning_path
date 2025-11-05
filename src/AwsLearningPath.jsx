import React from 'react';


const AwsLearningPath = () => {
  return (
    <div className="aws-learning-path">
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">☁️</div>
              <div>
                <h1>AWS Services Learning Path</h1>
                <div className="subtitle">A comprehensive guide for web developers</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="intro">
          <p>Amazon Web Services (AWS) is the world's most comprehensive and broadly adopted cloud platform. This guide organizes AWS services by category to help web developers understand and navigate the AWS ecosystem effectively.</p>
          <p>Follow the suggested learning path at the bottom to build your AWS skills step by step.</p>
        </div>

        <Section 
          number="1" 
          title="Core AWS Fundamentals" 
          type="cards"
          content={[
            { title: "AWS Management Console", description: "Main dashboard to access and manage AWS services through a web interface." },
            { title: "AWS CLI", description: "Command Line Interface to manage AWS services from your terminal." },
            { title: "AWS SDKs", description: "Software Development Kits for JavaScript, Python, etc. to use AWS in your code." },
            { title: "IAM", description: "Identity and Access Management to control user access and permissions." },
            { title: "Billing & Cost Management", description: "Track and control your AWS spending and set up budgets." }
          ]}
        />

        <Section 
          number="2" 
          title="Web Hosting & Compute" 
          type="table"
          content={[
            { service: "EC2", description: "Virtual servers for full control (good for Node.js, Django, etc.)" },
            { service: "Elastic Beanstalk", description: "Simplifies app deployment (auto-manages EC2, scaling, etc.)" },
            { service: "AWS Lambda", description: "Serverless functions (great for APIs, triggers, or automation)" },
            { service: "API Gateway", description: "Create and manage REST or WebSocket APIs" },
            { service: "Lightsail", description: "Simple VPS hosting for small web apps (easy alternative to EC2)" },
            { service: "AWS App Runner", description: "Deploy containerized web apps without managing infrastructure" },
            { service: "AWS Fargate", description: "Run containers without managing EC2 servers" }
          ]}
        />

        <Section 
          number="3" 
          title="Databases" 
          type="table"
          columns={["Service", "Type", "Description"]}
          content={[
            { service: "RDS", type: "SQL", description: "Supports MySQL, PostgreSQL, MariaDB, etc." },
            { service: "DynamoDB", type: "NoSQL", description: "Fully managed key-value store (fast & serverless)" },
            { service: "Aurora", type: "SQL", description: "High-performance managed MySQL/PostgreSQL-compatible DB" },
            { service: "ElastiCache", type: "Caching", description: "Redis/Memcached for performance" },
            { service: "Neptune", type: "Graph DB", description: "For relationship-based data (social networks, etc.)" }
          ]}
        />

        <Section 
          number="4" 
          title="Authentication & Authorization" 
          type="cards"
          content={[
            { title: "Amazon Cognito", description: "Authentication, user signup/login, JWT, OAuth integration." },
            { title: "IAM Roles/Policies", description: "Access control for AWS services and resources." },
            { title: "Secrets Manager / Parameter Store", description: "Securely store API keys, passwords, and configuration data." }
          ]}
        />

        <Section 
          number="5" 
          title="Storage & File Management" 
          type="table"
          columns={["Service", "Use Case"]}
          content={[
            { service: "S3", description: "Store static assets (images, videos, JS, CSS, backups)" },
            { service: "CloudFront", description: "Global CDN for fast content delivery" },
            { service: "EFS", description: "File storage for EC2 instances" },
            { service: "Glacier", description: "Long-term backups / archives" }
          ]}
        />

        <Section 
          number="6" 
          title="Developer Tools" 
          type="table"
          columns={["Service", "Description"]}
          content={[
            { service: "CodeCommit", description: "Private Git repositories" },
            { service: "CodeBuild", description: "Build and test your app automatically" },
            { service: "CodeDeploy", description: "Deploy updates to EC2/Lambda" },
            { service: "CodePipeline", description: "CI/CD pipeline orchestration" },
            { service: "Cloud9", description: "Online IDE for coding in the cloud" }
          ]}
        />

        <Section 
          number="7" 
          title="Networking" 
          type="cards"
          content={[
            { title: "VPC", description: "Virtual Private Cloud - Private network for your AWS resources" },
            { title: "Route 53", description: "Domain registration & DNS routing" },
            { title: "Load Balancer (ALB/ELB)", description: "Distribute traffic across servers" },
            { title: "CloudFront", description: "CDN for global caching and content delivery" },
            { title: "API Gateway", description: "Secure access to backend APIs" }
          ]}
        />

        <Section 
          number="8" 
          title="Monitoring & Security" 
          type="table"
          columns={["Service", "Description"]}
          content={[
            { service: "CloudWatch", description: "Monitor logs, metrics, alerts" },
            { service: "CloudTrail", description: "Log API calls (audit trail)" },
            { service: "AWS WAF", description: "Web Application Firewall" },
            { service: "Shield", description: "DDoS protection" },
            { service: "AWS Config", description: "Track configuration changes" }
          ]}
        />

        <Section 
          number="9" 
          title="Serverless & Event-Driven" 
          type="table"
          columns={["Service", "Description"]}
          content={[
            { service: "Lambda", description: "Run functions on demand" },
            { service: "EventBridge", description: "Event-driven workflows" },
            { service: "Step Functions", description: "Serverless workflows between Lambdas" },
            { service: "SNS", description: "Send push notifications or alerts" },
            { service: "SQS", description: "Message queue for asynchronous tasks" }
          ]}
        />

        <Section 
          number="10" 
          title="Front-End & Static Site Hosting" 
          type="table"
          columns={["Service", "Description"]}
          content={[
            { service: "S3 + CloudFront", description: "Static React/Next.js/Vue site hosting" },
            { service: "AWS Amplify", description: "Full-stack hosting (React, Next.js, GraphQL, Cognito, S3)" },
            { service: "App Runner", description: "Run full apps from Docker or source" },
            { service: "Lightsail", description: "Easy hosting for WordPress or static sites" }
          ]}
        />

        <Section 
          number="11" 
          title="Analytics & AI (Optional but Powerful)" 
          type="cards"
          content={[
            { title: "QuickSight", description: "Business analytics dashboards" },
            { title: "Athena", description: "Query data in S3 using SQL" },
            { title: "Glue", description: "Data ETL (Extract, Transform, Load)" },
            { title: "Rekognition", description: "Image/video analysis" },
            { title: "Comprehend", description: "NLP (text sentiment, keywords, etc.)" },
            { title: "Polly", description: "Text-to-speech" },
            { title: "Transcribe", description: "Speech-to-text" },
            { title: "Lex", description: "Chatbots / conversational AI" }
          ]}
        />

        <LearningPathSection />
      </div>

      <Footer />
    </div>
  );
};

// Section Component
const Section = ({ number, title, type, content, columns = ["Service", "Description"] }) => {
  return (
    <div className="section">
      <div className="section-header">
        <div className="section-icon">{number}</div>
        <h2>{title}</h2>
      </div>
      
      {type === 'cards' ? (
        <div className="cards-container">
          {content.map((item, index) => (
            <div key={index} className="card">
              <div className="card-header">{item.title}</div>
              <div className="card-body">
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={index}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.map((item, index) => (
              <tr key={index}>
                <td><strong>{item.service}</strong></td>
                {columns.includes('Type') && <td>{item.type}</td>}
                <td>{item.description}</td>
                {columns.includes('Use Case') && <td>{item.description}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// Learning Path Section Component
const LearningPathSection = () => {
  const steps = [
    { number: "1", title: "Core & IAM", description: "Learn how AWS works and understand IAM for access management." },
    { number: "2", title: "S3 + CloudFront", description: "Host static websites and understand content delivery networks." },
    { number: "3", title: "Lambda + API Gateway + DynamoDB", description: "Build a serverless API with function-as-a-service and NoSQL database." },
    { number: "4", title: "RDS + EC2/Beanstalk", description: "Deploy full-stack applications with relational databases and virtual servers." },
    { number: "5", title: "Amplify + Cognito", description: "Add authentication and deploy frontend applications with AWS Amplify." },
    { number: "6", title: "CloudWatch + Route 53 + WAF", description: "Implement monitoring, domain management, and security for your applications." }
  ];

  return (
    <div className="section">
      <div className="section-header">
        <div className="section-icon">📚</div>
        <h2>Suggested Learning Path (for Web Devs)</h2>
      </div>
      <div className="learning-path">
        {steps.map((step, index) => (
          <div key={index} className="path-step">
            <div className="step-number">{step.number}</div>
            <div className="step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>AWS Services Learning Path for Web Developers</p>
        <p>Organized by category with a suggested learning progression</p>
      </div>
    </footer>
  );
};

export default AwsLearningPath;