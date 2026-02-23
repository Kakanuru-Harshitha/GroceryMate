# AWS Deployment Guide - GroceryMate

## Architecture
```
User → EC2 (Spring Boot JAR with React) → RDS (MySQL)
```

Single JAR serves both the API and the React frontend.

---

## Step 1: Create RDS MySQL Database

1. Go to **AWS Console → RDS → Create Database**
2. Settings:
   - Engine: **MySQL 8.0**
   - Template: **Free tier**
   - DB instance identifier: `grocerymate-db`
   - Master username: `admin`
   - Master password: (choose a strong password, save it)
   - Instance class: `db.t3.micro` (free tier)
   - Storage: 20 GB
3. Connectivity:
   - VPC: Default VPC
   - Public access: **Yes** (for initial setup; disable later)
   - Security group: Create new → allow port **3306** from your EC2's security group
4. Click **Create database** and wait ~5 minutes
5. Note the **Endpoint** (e.g., `grocerymate-db.xxxx.us-east-1.rds.amazonaws.com`)

### Create the database:
Connect to your RDS from your local machine (or EC2):
```bash
mysql -h <RDS-ENDPOINT> -u admin -p
```
Then run:
```sql
CREATE DATABASE grocerymate;
```

---

## Step 2: Launch EC2 Instance

1. Go to **AWS Console → EC2 → Launch Instance**
2. Settings:
   - Name: `grocerymate-server`
   - AMI: **Amazon Linux 2023**
   - Instance type: `t2.micro` (free tier)
   - Key pair: Create new or use existing (download the `.pem` file)
   - Security group: Allow:
     - **SSH (22)** from your IP
     - **HTTP (80)** from anywhere
     - **Custom TCP (8080)** from anywhere
3. Click **Launch instance**

---

## Step 3: Set Up EC2

SSH into your instance:
```bash
ssh -i your-key.pem ec2-user@<EC2-PUBLIC-IP>
```

Install Java 24:
```bash
# Download and install Java 24
sudo yum install -y wget
wget https://download.oracle.com/java/24/latest/jdk-24_linux-x64_bin.rpm
sudo rpm -i jdk-24_linux-x64_bin.rpm
java -version
```

---

## Step 4: Deploy the JAR

### On your local machine, build the JAR:
```bash
cd backend
./gradlew bootJar
```

### Upload to EC2:
```bash
scp -i your-key.pem backend/build/libs/grocerymate-1.0.0.jar ec2-user@<EC2-PUBLIC-IP>:~
```

### On EC2, create a startup script:
```bash
cat > ~/start.sh << 'EOF'
#!/bin/bash
export DB_URL="jdbc:mysql://<RDS-ENDPOINT>:3306/grocerymate?useSSL=true&serverTimezone=UTC"
export DB_USERNAME="admin"
export DB_PASSWORD="<YOUR-RDS-PASSWORD>"
export PORT=8080

nohup java -jar ~/grocerymate-1.0.0.jar > ~/app.log 2>&1 &
echo "App started. PID: $!"
EOF
chmod +x ~/start.sh
```

### Start the app:
```bash
~/start.sh
```

### Check if it's running:
```bash
curl http://localhost:8080/api/items | head -100
```

---

## Step 5: Access Your App

Open in browser:
```
http://<EC2-PUBLIC-IP>:8080
```

---

## Optional: Run on Port 80 (No :8080)

```bash
# Redirect port 80 → 8080
sudo iptables -t nat -A PREROUTING -p tcp --dport 80 -j REDIRECT --to-port 8080
```

Then access at: `http://<EC2-PUBLIC-IP>`

---

## Optional: Auto-Start on Reboot

Create a systemd service:
```bash
sudo tee /etc/systemd/system/grocerymate.service << EOF
[Unit]
Description=GroceryMate App
After=network.target

[Service]
User=ec2-user
Environment=DB_URL=jdbc:mysql://<RDS-ENDPOINT>:3306/grocerymate?useSSL=true&serverTimezone=UTC
Environment=DB_USERNAME=admin
Environment=DB_PASSWORD=<YOUR-RDS-PASSWORD>
Environment=PORT=8080
ExecStart=/usr/bin/java -jar /home/ec2-user/grocerymate-1.0.0.jar
Restart=always

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl enable grocerymate
sudo systemctl start grocerymate
sudo systemctl status grocerymate
```

---

## Useful Commands

```bash
# View logs
tail -f ~/app.log

# Stop the app
pkill -f grocerymate

# Restart
~/start.sh

# Check if running
ps aux | grep grocerymate
```

---

## Cost (Free Tier)
- EC2 t2.micro: **Free** (750 hrs/month for 12 months)
- RDS db.t3.micro: **Free** (750 hrs/month for 12 months)
- Storage: **Free** (20 GB included)

After free tier expires: ~$15-20/month
