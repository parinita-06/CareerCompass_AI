from sqlalchemy.orm import Session
from . import models

MOCK_ROLES = [
    {
        "role_name": "Frontend Engineer",
        "required_skills": ["React", "TypeScript", "Tailwind CSS", "HTML/CSS", "Git", "UI Design"],
        "description": "Frontend Engineers design and build modern user interfaces. They ensure responsive layout architectures, modular components design, and seamless interactions across devices."
    },
    {
        "role_name": "Backend Engineer",
        "required_skills": ["Python", "FastAPI", "PostgreSQL", "REST APIs", "Docker", "System Design"],
        "description": "Backend Engineers architect server-side logics, robust databases integrations, APIs development, and scalable system components architectures."
    },
    {
        "role_name": "DevOps Engineer",
        "required_skills": ["Docker", "Kubernetes", "AWS", "CI/CD Pipelines", "Linux", "Git", "Bash"],
        "description": "DevOps Engineers manage automation, container orchestration, cloud configurations, deployment cycles, and infrastructure operations reliability."
    },
    {
        "role_name": "Data Scientist",
        "required_skills": ["Python", "SQL", "Machine Learning", "Pandas/NumPy", "Statistics", "Data Visualization"],
        "description": "Data Scientists analyze complex datasets, build machine learning models, run statistics calculations, and generate predictive data reports."
    },
    {
        "role_name": "Product Manager",
        "required_skills": ["Product Strategy", "Agile/Scrum", "Wireframing", "Market Research", "Data Analytics", "Communication"],
        "description": "Product Managers guide product life cycles, coordinate features roadmaps, conduct user feedback research, and bridge development to design."
    },
    {
        "role_name": "Data Analyst",
        "required_skills": ["SQL", "Excel", "Tableau/PowerBI", "Python", "Data Cleaning", "Business Intelligence"],
        "description": "Data Analysts clean information, configure operational metrics dashboards, write reports, and identify structural insights to guide business options."
    },
    {
        "role_name": "Cloud Architect",
        "required_skills": ["AWS/GCP", "Terraform", "Networking", "Cloud Security", "System Architecture"],
        "description": "Cloud Architects design enterprise cloud networks, configure resource nodes provisioning, manage identity policies, and establish backup recoveries."
    },
    {
        "role_name": "UI/UX Designer",
        "required_skills": ["Figma", "Wireframing", "User Research", "Prototyping", "Visual Design", "Interaction Design"],
        "description": "UI/UX Designers build application mockups, formulate design systems, construct flow prototypes, and research user layouts behavior."
    }
]

def seed_target_roles(db: Session):
    for role in MOCK_ROLES:
        existing = db.query(models.TargetRole).filter(models.TargetRole.role_name == role["role_name"]).first()
        if not existing:
            db_role = models.TargetRole(
                role_name=role["role_name"],
                required_skills=role["required_skills"],
                description=role["description"]
            )
            db.add(db_role)
    db.commit()
    print("Pre-seeded TargetRoles data successfully.")
    return True
